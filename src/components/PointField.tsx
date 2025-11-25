import React from 'react';
import { HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface PointFieldProps {
  point: { x: number; y: number };
  onChange: (point: { x: number; y: number }) => void;
  tooltip?: string;
}

const PointField: React.FC<PointFieldProps> = ({
  point,
  onChange,
  tooltip
}) => {
  const handleXChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const x = parseFloat(e.target.value);
    onChange({ ...point, x });
  };

  const handleYChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const y = parseFloat(e.target.value);
    onChange({ ...point, y });
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Selected Point (x, y)
        </label>
        {tooltip && (
          <div className="group relative ml-2">
            <HelpCircle className="h-4 w-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              whileHover={{ opacity: 1, scale: 1 }}
              className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded-lg p-2 w-48 z-10 shadow-lg"
            >
              {tooltip}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
            </motion.div>
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <motion.div 
          className="w-1/2"
          whileHover={{ scale: 1.01 }}
          whileFocus={{ scale: 1.01 }}
        >
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            X
          </label>
          <input
            type="number"
            value={point.x}
            onChange={handleXChange}
            step="0.1"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition shadow-sm font-mono text-sm"
          />
        </motion.div>
        <motion.div 
          className="w-1/2"
          whileHover={{ scale: 1.01 }}
          whileFocus={{ scale: 1.01 }}
        >
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
            Y
          </label>
          <input
            type="number"
            value={point.y}
            onChange={handleYChange}
            step="0.1"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition shadow-sm font-mono text-sm"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default PointField;