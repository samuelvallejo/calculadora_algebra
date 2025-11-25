import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Plus, Minus, X, RefreshCw, Square } from 'lucide-react';
import ErrorMessage from './ErrorMessage';
import { formatMatrix, parseMatrix, linalg } from '../utils/linalg';

type MatrixResult = {
  title: string;
  matrix?: number[][];
  value?: number;
  note?: string;
};

const MatrixCalculator: React.FC = () => {
  const [matrixA, setMatrixA] = useState('1 2\n3 4');
  const [matrixB, setMatrixB] = useState('5 6\n7 8');
  const [result, setResult] = useState<MatrixResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleBinaryOperation = (operation: 'add' | 'sub' | 'mul', label: string) => {
    try {
      setError(null);
      const a = parseMatrix(matrixA);
      const b = parseMatrix(matrixB);

      if ((operation === 'add' || operation === 'sub') && (a.length !== b.length || a[0].length !== b[0].length)) {
        throw new Error('Las matrices deben tener el mismo tamano para sumar o restar');
      }

      if (operation === 'mul' && a[0].length !== b.length) {
        throw new Error('Para multiplicar, columnas de A deben coincidir con filas de B');
      }

      let matrix: number[][];
      if (operation === 'add') {
        matrix = linalg.add(a, b) as number[][];
      } else if (operation === 'sub') {
        matrix = linalg.subtract(a, b) as number[][];
      } else {
        matrix = linalg.multiply(a, b) as number[][];
      }

      setResult({ title: label, matrix });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo completar la operacion';
      setError(message);
      setResult(null);
    }
  };

  const handleSingleOperation = (operation: 'det' | 'inv' | 'transpose', label: string) => {
    try {
      setError(null);
      const a = parseMatrix(matrixA);

      const isSquare = a.length === a[0].length;
      if ((operation === 'det' || operation === 'inv') && !isSquare) {
        throw new Error('Para determinante o inversa la matriz A debe ser cuadrada');
      }

      if (operation === 'det') {
        const detValue = Number(linalg.det(a));
        setResult({ title: label, value: detValue });
        return;
      }

      if (operation === 'inv') {
        const detValue = Number(linalg.det(a));
        if (Math.abs(detValue) < 1e-10) {
          throw new Error('La matriz A es singular, no tiene inversa');
        }
        const matrix = linalg.inv(a) as number[][];
        setResult({ title: label, matrix, note: `det(A) = ${detValue.toFixed(4)}` });
        return;
      }

      const matrix = linalg.transpose(a) as number[][];
      setResult({ title: label, matrix });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo completar la operacion';
      setError(message);
      setResult(null);
    }
  };

  const reset = () => {
    setMatrixA('1 2\n3 4');
    setMatrixB('5 6\n7 8');
    setResult(null);
    setError(null);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-slate-700/50 dark:to-slate-700/30">
        <div className="p-2 rounded-lg bg-blue-600 text-white shadow-md">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Matrices</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Suma, resta, producto, determinante e inversa</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Matriz A</label>
              <span className="text-xs text-gray-500 dark:text-gray-400">Filas separadas por salto de linea</span>
            </div>
            <textarea
              value={matrixA}
              onChange={(e) => setMatrixA(e.target.value)}
              className="w-full h-28 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white p-3 font-mono text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="1 2&#10;3 4"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-200">Matriz B</label>
              <span className="text-xs text-gray-500 dark:text-gray-400">Usada para suma/resta/producto</span>
            </div>
            <textarea
              value={matrixB}
              onChange={(e) => setMatrixB(e.target.value)}
              className="w-full h-28 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-white p-3 font-mono text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="5 6&#10;7 8"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <motion.button
            onClick={() => handleBinaryOperation('add', 'A + B')}
            className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus className="h-4 w-4" />
            Sumar
          </motion.button>

          <motion.button
            onClick={() => handleBinaryOperation('sub', 'A - B')}
            className="flex items-center gap-2 px-3 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Minus className="h-4 w-4" />
            Restar
          </motion.button>

          <motion.button
            onClick={() => handleBinaryOperation('mul', 'A x B')}
            className="flex items-center gap-2 px-3 py-2 bg-emerald-600 text-white rounded-lg shadow-md hover:bg-emerald-700 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <X className="h-4 w-4" />
            Multiplicar
          </motion.button>

          <motion.button
            onClick={() => handleSingleOperation('det', 'det(A)')}
            className="flex items-center gap-2 px-3 py-2 bg-amber-500 text-white rounded-lg shadow-md hover:bg-amber-600 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Calculator className="h-4 w-4" />
            Determinante
          </motion.button>

          <motion.button
            onClick={() => handleSingleOperation('transpose', 'A transpuesta')}
            className="flex items-center gap-2 px-3 py-2 bg-cyan-600 text-white rounded-lg shadow-md hover:bg-cyan-700 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <RefreshCw className="h-4 w-4" />
            Transponer
          </motion.button>

          <motion.button
            onClick={() => handleSingleOperation('inv', 'A inversa')}
            className="flex items-center gap-2 px-3 py-2 bg-rose-600 text-white rounded-lg shadow-md hover:bg-rose-700 transition"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Square className="h-4 w-4" />
            Inversa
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
          <div className="mt-2 p-3 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700/30 dark:to-slate-700/10 border border-gray-200 dark:border-gray-700">
            <p className="text-sm font-semibold text-gray-800 dark:text-white mb-2">{result.title}</p>
            {result.value !== undefined && (
              <p className="font-mono text-sm text-gray-800 dark:text-gray-100">Resultado: {result.value}</p>
            )}
            {result.matrix && (
              <pre className="mt-2 p-3 rounded bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 font-mono text-sm overflow-x-auto text-gray-800 dark:text-gray-100 whitespace-pre">
                {formatMatrix(result.matrix)}
              </pre>
            )}
            {result.note && (
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 italic">{result.note}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MatrixCalculator;
