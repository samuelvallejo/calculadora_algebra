import React from 'react';
import { FunctionSquare as Function, GitBranch } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md transition-colors duration-300 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90 border-b border-gray-100 dark:border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-2"
        >
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg shadow-md">
            <Function className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              Calculadora de Algebra
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
              Matrices, vectores, sistemas lineales y visualizacion 3D
            </p>
          </div>
        </motion.div>
        
        <div className="flex items-center space-x-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="#" className="flex items-center text-xs md:text-sm text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
              <GitBranch className="h-4 w-4 mr-1" />
              <span className="hidden md:inline">Fork on GitHub</span>
              <span className="md:hidden">Fork</span>
            </a>
          </motion.div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
