import React from 'react';
import { motion } from 'framer-motion';
import { Square } from 'lucide-react';

interface TangentPlaneInfoProps {
  tangentPlane: { equation: string; data: any };
}

const TangentPlaneInfo: React.FC<TangentPlaneInfoProps> = ({ tangentPlane }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="p-4 bg-gradient-to-r from-amber-50 to-amber-100/50 dark:from-amber-900/20 dark:to-amber-800/10 rounded-lg border border-amber-200 dark:border-amber-800/50 shadow-sm"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="p-1.5 bg-amber-100 dark:bg-amber-800/30 rounded-full">
          <Square className="text-amber-600 dark:text-amber-400 h-4 w-4" />
        </div>
        <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-300">
          Tangent Plane
        </h3>
      </div>

      <div className="mt-2 bg-white/80 dark:bg-slate-800/80 p-3 rounded shadow-sm border border-amber-100 dark:border-slate-700/50">
        <p className="text-gray-600 dark:text-gray-300 text-xs uppercase tracking-wider font-semibold mb-2">Equation:</p>
        <div className="font-mono text-sm md:text-base p-3 bg-gradient-to-r from-amber-50 to-amber-100/70 dark:from-slate-900/50 dark:to-amber-900/10 rounded overflow-x-auto border border-amber-100 dark:border-amber-900/30">
          <code className="text-amber-800 dark:text-amber-300">{tangentPlane.equation}</code>
        </div>
      </div>

      <div className="mt-3 text-xs text-gray-500 dark:text-gray-400 italic bg-white/60 dark:bg-slate-800/60 p-2 rounded border border-amber-50 dark:border-slate-700/30">
        <p>
          The tangent plane touches the surface at the selected point and has the same
          slope in all directions. It provides a linear approximation of the surface near the point.
        </p>
      </div>
    </motion.div>
  );
};

export default TangentPlaneInfo;