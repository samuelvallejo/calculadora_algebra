import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

interface GradientInfoProps {
  gradientVector: { dx: number; dy: number; z: number };
}

const GradientInfo: React.FC<GradientInfoProps> = ({ gradientVector }) => {
  const magnitudeValue = Math.sqrt(
    Math.pow(gradientVector.dx, 2) + Math.pow(gradientVector.dy, 2)
  ).toFixed(4);

  const directionValue = (
    (Math.atan2(gradientVector.dy, gradientVector.dx) * 180) / Math.PI
  ).toFixed(2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-4 bg-gradient-to-r from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/10 rounded-lg border border-blue-200 dark:border-blue-800/50 shadow-sm"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="p-1.5 bg-blue-100 dark:bg-blue-800/30 rounded-full">
          <TrendingUp className="text-blue-600 dark:text-blue-400 h-4 w-4" />
        </div>
        <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-300">
          Gradient Vector
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2 text-sm">
        <div className="space-y-2">
          <p className="text-gray-600 dark:text-gray-300 text-xs uppercase tracking-wider font-semibold">Components:</p>
          <div className="flex items-center justify-between bg-white/80 dark:bg-slate-800/80 p-2 rounded shadow-sm border border-blue-100 dark:border-slate-700/50">
            <span className="font-mono">df/dx:</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400 font-mono">
              {gradientVector.dx.toFixed(4)}
            </span>
          </div>
          <div className="flex items-center justify-between bg-white/80 dark:bg-slate-800/80 p-2 rounded shadow-sm border border-blue-100 dark:border-slate-700/50">
            <span className="font-mono">df/dy:</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400 font-mono">
              {gradientVector.dy.toFixed(4)}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-gray-600 dark:text-gray-300 text-xs uppercase tracking-wider font-semibold">Properties:</p>
          <div className="flex items-center justify-between bg-white/80 dark:bg-slate-800/80 p-2 rounded shadow-sm border border-blue-100 dark:border-slate-700/50">
            <span>Magnitude:</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400 font-mono">
              {magnitudeValue}
            </span>
          </div>
          <div className="flex items-center justify-between bg-white/80 dark:bg-slate-800/80 p-2 rounded shadow-sm border border-blue-100 dark:border-slate-700/50">
            <span>Direction:</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400 font-mono">
              {directionValue} deg
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 text-xs text-gray-500 dark:text-gray-400 italic bg-white/60 dark:bg-slate-800/60 p-2 rounded border border-blue-50 dark:border-slate-700/30">
        <p>
          The gradient points in the direction of steepest ascent on the surface at the selected point.
        </p>
      </div>
    </motion.div>
  );
};

export default GradientInfo;
