import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="p-3 bg-gradient-to-r from-red-50 to-red-100/50 dark:from-red-900/20 dark:to-red-800/10 rounded-lg border border-red-200 dark:border-red-800/50 flex items-start gap-2 shadow-sm"
    >
      <div className="p-1 bg-red-100 dark:bg-red-800/30 rounded-full flex-shrink-0">
        <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400" />
      </div>
      <div className="text-sm text-red-800 dark:text-red-200">{message}</div>
    </motion.div>
  );
};

export default ErrorMessage;