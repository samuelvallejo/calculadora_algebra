import React from 'react';
import { motion } from 'framer-motion';

interface LoadingSpinnerProps {
  size?: number;
  color?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 40, 
  color = 'border-blue-600 dark:border-blue-400'
}) => {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className={`rounded-full ${color} border-t-transparent`}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderWidth: `${size * 0.125}px`
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  );
};

export default LoadingSpinner;