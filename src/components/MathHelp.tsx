import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import { mathConstants, mathFunctions } from '../utils/defaults';

const MathHelp: React.FC = () => {
  return (
    <div className="mt-2">
      <div className="flex items-center mb-2">
        <HelpCircle className="h-4 w-4 text-green-500 mr-2" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Mathematical Reference</span>
      </div>
      
      <div className="p-3 bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/10 rounded-lg border border-green-100 dark:border-green-800/50">
        <h4 className="text-sm font-medium text-green-700 dark:text-green-300 mb-2">
          Available Constants
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
          {mathConstants.map((constant, index) => (
            <motion.div 
              key={index}
              className="text-xs p-2 bg-white/80 dark:bg-slate-800/80 rounded shadow-sm border border-green-100 dark:border-green-900/30"
              whileHover={{ y: -2, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}
            >
              <span className="font-medium text-gray-700 dark:text-gray-300">
                {constant.name}
              </span>
              <span className="block text-gray-500 dark:text-gray-400 font-mono">
                {constant.value}
              </span>
            </motion.div>
          ))}
        </div>

        <h4 className="text-sm font-medium text-green-700 dark:text-green-300 mb-2">
          Common Functions
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {mathFunctions.map((fn, index) => (
            <motion.div 
              key={index}
              className="text-xs p-2 bg-white/80 dark:bg-slate-800/80 rounded shadow-sm border border-green-100 dark:border-green-900/30"
              whileHover={{ y: -2, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}
            >
              <span className="font-mono text-gray-700 dark:text-gray-300 font-semibold">
                {fn.name}
              </span>
              <span className="block text-gray-500 dark:text-gray-400">
                {fn.description}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="mt-2 text-xs text-gray-500 italic">
        Use these functions and constants in your expressions
      </div>
    </div>
  );
};

export default MathHelp;