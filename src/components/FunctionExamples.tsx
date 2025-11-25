import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Copy } from 'lucide-react';
import { exampleFunctions } from '../utils/defaults';
import { toast } from 'react-toastify';

interface FunctionExamplesProps {
  onSelectFunction: (fn: string) => void;
}

const FunctionExamples: React.FC<FunctionExamplesProps> = ({ onSelectFunction }) => {
  const handleSelect = (fn: string) => {
    onSelectFunction(fn);
    toast.info(`Function selected: ${fn}`);
  };

  return (
    <div className="mt-2">
      <div className="flex items-center mb-2">
        <Lightbulb className="h-4 w-4 text-amber-500 mr-2" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Example Functions</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-700/30 dark:to-slate-700/10 rounded-lg border border-blue-100 dark:border-slate-600/50">
        {exampleFunctions.map((fn, index) => (
          <motion.button
            key={index}
            onClick={() => handleSelect(fn.value)}
            className="flex items-center justify-between text-sm p-2 rounded-md hover:bg-blue-100/80 dark:hover:bg-slate-600/80 transition-colors group"
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(219, 234, 254, 0.8)' }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-gray-700 dark:text-gray-200 font-medium">
              {fn.name}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-gray-500 dark:text-gray-400 font-mono text-xs">
                {fn.value}
              </span>
              <Copy className="h-3 w-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.button>
        ))}
      </div>
      <div className="mt-2 text-xs text-gray-500 italic">
        Click any example to use it in the function input
      </div>
    </div>
  );
};

export default FunctionExamples;