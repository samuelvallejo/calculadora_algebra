import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, RefreshCw, Braces } from 'lucide-react';
import ErrorMessage from './ErrorMessage';
import { formatVector, parseMatrix, parseVector, linalg } from '../utils/linalg';

type SystemResult = {
  solution: number[];
  determinant: number;
  check?: number[];
};

const LinearSystemSolver: React.FC = () => {
  const [coefficients, setCoefficients] = useState('2 1 -1\n-3 -1 2\n-2 1 2');
  const [constants, setConstants] = useState('8 -11 -3');
  const [result, setResult] = useState<SystemResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const solve = () => {
    try {
      setError(null);
      const A = parseMatrix(coefficients);
      const b = parseVector(constants);

      if (A.length !== b.length) {
        throw new Error('Debe haber un termino independiente por cada ecuacion');
      }

      if (!A.every((row) => row.length === A.length)) {
        throw new Error('La matriz de coeficientes debe ser cuadrada');
      }

      const determinant = Number(linalg.det(A));
      if (Math.abs(determinant) < 1e-10) {
        throw new Error('El sistema no tiene solucion unica (determinante cercano a 0)');
      }

      const rawSolution = linalg.lusolve(A, b) as number[][];
      const solution = rawSolution.map((row) => Number(row[0]));
      const check = linalg.multiply(A, solution) as number[];

      setResult({ solution, determinant, check });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo resolver el sistema';
      setError(message);
      setResult(null);
    }
  };

  const reset = () => {
    setCoefficients('2 1 -1\n-3 -1 2\n-2 1 2');
    setConstants('8 -11 -3');
    setResult(null);
    setError(null);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-700/50 dark:to-slate-700/30">
        <div className="p-2 rounded-lg bg-amber-500 text-white shadow-md">
          <Braces className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Ecuaciones lineales</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Resolver Ax = b con eliminacion LU</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Matriz de coeficientes (A)</label>
            <textarea
              value={coefficients}
              onChange={(e) => setCoefficients(e.target.value)}
              className="w-full h-24 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white p-3 font-mono text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Ej: 2 1 -1&#10;-3 -1 2&#10;-2 1 2"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Vector de terminos independientes (b)</label>
            <textarea
              value={constants}
              onChange={(e) => setConstants(e.target.value)}
              className="w-full h-24 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white p-3 font-mono text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder="Ej: 8 -11 -3"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <motion.button
            onClick={solve}
            className="flex items-center gap-2 px-3 py-2 bg-amber-500 text-white rounded-lg shadow-md hover:bg-amber-600 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Calculator className="h-4 w-4" />
            Resolver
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
          <div className="p-3 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-700/40 dark:to-slate-700/20 border border-amber-100 dark:border-slate-700 space-y-2">
            <p className="text-sm font-semibold text-gray-800 dark:text-white">Solucion</p>
            <p className="font-mono text-sm text-gray-800 dark:text-gray-100">x = {formatVector(result.solution)}</p>
            <p className="text-xs text-gray-600 dark:text-gray-300">det(A) = {result.determinant.toFixed(4)}</p>
            {result.check && (
              <p className="text-xs text-gray-600 dark:text-gray-300">
                Verificacion Ax = {formatVector(result.check)}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LinearSystemSolver;
