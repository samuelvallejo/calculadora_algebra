import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, RefreshCw, Navigation2 } from 'lucide-react';
import ErrorMessage from './ErrorMessage';
import { formatVector, parseVector, linalg } from '../utils/linalg';

type VectorResult = {
  sum: number[];
  diff: number[];
  dot: number;
  cross?: number[] | null;
  magnitudeA: number;
  magnitudeB: number;
  unitA?: number[];
  unitB?: number[];
  angle?: number;
};

const VectorCalculator: React.FC = () => {
  const [vectorA, setVectorA] = useState('1 2 3');
  const [vectorB, setVectorB] = useState('4 5 6');
  const [result, setResult] = useState<VectorResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculate = () => {
    try {
      setError(null);
      const a = parseVector(vectorA);
      const b = parseVector(vectorB);

      if (a.length !== b.length) {
        throw new Error('Los vectores deben tener el mismo tamano');
      }

      const sum = linalg.add(a, b) as number[];
      const diff = linalg.subtract(a, b) as number[];
      const dot = Number(linalg.dot(a, b));
      const magnitudeA = Number(linalg.norm(a));
      const magnitudeB = Number(linalg.norm(b));

      const cross = a.length === 3 && b.length === 3 ? (linalg.cross(a, b) as number[]) : null;
      const unitA = magnitudeA ? (linalg.divide(a, magnitudeA) as number[]) : undefined;
      const unitB = magnitudeB ? (linalg.divide(b, magnitudeB) as number[]) : undefined;

      let angle: number | undefined;
      if (magnitudeA && magnitudeB) {
        const cos = dot / (magnitudeA * magnitudeB);
        const clamped = Math.min(1, Math.max(-1, cos));
        angle = (Math.acos(clamped) * 180) / Math.PI;
      }

      setResult({
        sum,
        diff,
        dot,
        cross,
        magnitudeA,
        magnitudeB,
        unitA,
        unitB,
        angle,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudieron calcular las operaciones';
      setError(message);
      setResult(null);
    }
  };

  const reset = () => {
    setVectorA('1 2 3');
    setVectorB('4 5 6');
    setResult(null);
    setError(null);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-slate-700/50 dark:to-slate-700/30">
        <div className="p-2 rounded-lg bg-emerald-600 text-white shadow-md">
          <Navigation2 className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Vectores</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Suma, diferencia, producto punto y cruz</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Vector A</label>
            <textarea
              value={vectorA}
              onChange={(e) => setVectorA(e.target.value)}
              className="w-full h-20 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white p-3 font-mono text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="1 2 3"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Vector B</label>
            <textarea
              value={vectorB}
              onChange={(e) => setVectorB(e.target.value)}
              className="w-full h-20 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white p-3 font-mono text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="4 5 6"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <motion.button
            onClick={calculate}
            className="flex items-center gap-2 px-3 py-2 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Calculator className="h-4 w-4" />
            Calcular
          </motion.button>

          <motion.button
            onClick={reset}
            className="flex items-center gap-2 px-3 py-2 bg-gray-200 text-gray-800 dark:bg-slate-700 dark:text-white rounded-lg shadow-md hover:bg-gray-300 dark:hover:bg-slate-600 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <RefreshCw className="h-4 w-4" />
            Limpiar
          </motion.button>
        </div>

        {error && <ErrorMessage message={error} />}

        {result && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-slate-700/40 dark:to-slate-700/20 border border-emerald-100 dark:border-slate-700">
              <p className="text-sm font-semibold text-gray-800 dark:text-white">Resultados basicos</p>
              <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-200 font-mono">
                <li> A + B = {formatVector(result.sum)} </li>
                <li> A - B = {formatVector(result.diff)} </li>
                <li> A dot B = {result.dot.toFixed(4)} </li>
                {result.cross && <li> A x B = {formatVector(result.cross)} </li>}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-slate-700/40 dark:to-slate-700/20 border border-emerald-100 dark:border-slate-700">
              <p className="text-sm font-semibold text-gray-800 dark:text-white">Magnitudes</p>
              <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-200 font-mono">
                <li>|A| = {result.magnitudeA.toFixed(4)}</li>
                <li>|B| = {result.magnitudeB.toFixed(4)}</li>
                {result.unitA && <li>uA = {formatVector(result.unitA)}</li>}
                {result.unitB && <li>uB = {formatVector(result.unitB)}</li>}
                {result.angle !== undefined && <li>Angulo = {result.angle.toFixed(2)} deg</li>}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VectorCalculator;
