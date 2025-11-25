import React from 'react';
import { Heart, Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700 py-4 px-4 transition-colors duration-300">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400"
        >
          <span>Hecho con</span>
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              repeat: Infinity, 
              repeatType: "reverse", 
              duration: 1.5,
            }}
          >
            <Heart className="h-4 w-4 text-red-500 inline" />
          </motion.div>
          <span className="hidden sm:inline">para matrices, vectores y superficies</span>
          <span className="sm:hidden">para matematicas</span>
        </motion.div>
        
        <div className="text-xs text-center md:text-right text-gray-500 dark:text-gray-500">
          (c) {currentYear} Laboratorio de algebra lineal y 3D
        </div>
        
        <div className="flex space-x-4">
          <motion.a
            href="#"
            className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors flex items-center space-x-1 text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </motion.a>
          
          <motion.a
            href="#"
            className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors flex items-center space-x-1 text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink className="h-4 w-4" />
            <span>Documentacion</span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
