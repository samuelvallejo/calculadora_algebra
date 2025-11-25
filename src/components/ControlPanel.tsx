import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, RefreshCw, Save, ChevronDown, ChevronUp } from 'lucide-react';
import InputField from './InputField';
import RangeField from './RangeField';
import PointField from './PointField';
import GradientInfo from './GradientInfo';
import TangentPlaneInfo from './TangentPlaneInfo';
import ErrorMessage from './ErrorMessage';
import FunctionExamples from './FunctionExamples';
import MathHelp from './MathHelp';
import LoadingSpinner from './LoadingSpinner';

interface ControlPanelProps {
  functionString: string;
  setFunctionString: (value: string) => void;
  xRange: [number, number];
  setXRange: (range: [number, number]) => void;
  yRange: [number, number];
  setYRange: (range: [number, number]) => void;
  selectedPoint: { x: number; y: number };
  setSelectedPoint: (point: { x: number; y: number }) => void;
  onCalculate: () => void;
  gradientVector: { dx: number; dy: number; z: number } | null;
  tangentPlane: { equation: string; data: any } | null;
  error: string | null;
  isCalculating: boolean;
  showExamples: boolean;
  setShowExamples: (show: boolean) => void;
  showMathHelp: boolean;
  setShowMathHelp: (show: boolean) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  functionString,
  setFunctionString,
  xRange,
  setXRange,
  yRange,
  setYRange,
  selectedPoint,
  setSelectedPoint,
  onCalculate,
  gradientVector,
  tangentPlane,
  error,
  isCalculating,
  showExamples,
  setShowExamples,
  showMathHelp,
  setShowMathHelp
}) => {
  const handleReset = () => {
    setFunctionString('x^2 + y^2');
    setXRange([-5, 5]);
    setYRange([-5, 5]);
    setSelectedPoint({ x: 1, y: 1 });
  };

  const handleExport = () => {
    // This would be implemented to export the visualization
    alert('Export functionality would be implemented here!');
  };

  const toggleExamples = () => {
    setShowExamples(!showExamples);
    if (showMathHelp) setShowMathHelp(false);
  };

  const toggleMathHelp = () => {
    setShowMathHelp(!showMathHelp);
    if (showExamples) setShowExamples(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full lg:w-1/3 bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-300 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90 border border-gray-100 dark:border-gray-700"
    >
      <div className="p-5 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-700/30 dark:to-slate-700/50">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Control Panel</h2>
      </div>

      <div className="p-5 space-y-6">
        <InputField
          label="Function z = f(x, y)"
          value={functionString}
          onChange={setFunctionString}
          placeholder="e.g., x^2 + y^2, sin(x)*cos(y)"
          tooltip="Enter a mathematical function of x and y variables"
        />

        <div className="flex justify-between gap-2">
          <motion.button
            onClick={toggleExamples}
            className="flex items-center text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 gap-1"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Example functions</span>
            {showExamples ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </motion.button>
          
          <motion.button
            onClick={toggleMathHelp}
            className="flex items-center text-sm text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 gap-1"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Math reference</span>
            {showMathHelp ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {showExamples && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <FunctionExamples onSelectFunction={setFunctionString} />
            </motion.div>
          )}
        </AnimatePresence>
        
        <AnimatePresence>
          {showMathHelp && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <MathHelp />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RangeField
            label="X Range"
            range={xRange}
            onChange={setXRange}
            tooltip="Set the minimum and maximum values for X"
          />
          <RangeField
            label="Y Range"
            range={yRange}
            onChange={setYRange}
            tooltip="Set the minimum and maximum values for Y"
          />
        </div>

        <PointField
          point={selectedPoint}
          onChange={setSelectedPoint}
          tooltip="Set the point where gradient and tangent plane will be calculated"
        />

        {error && <ErrorMessage message={error} />}

        {gradientVector && !error && <GradientInfo gradientVector={gradientVector} />}
        
        {tangentPlane && !error && <TangentPlaneInfo tangentPlane={tangentPlane} />}

        <div className="flex flex-wrap gap-3 pt-4">
          <motion.button
            onClick={onCalculate}
            disabled={isCalculating}
            className={`flex items-center justify-center px-4 py-2 rounded-lg transition shadow-md ${
              isCalculating 
                ? 'bg-blue-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
            }`}
            whileHover={!isCalculating ? { scale: 1.02 } : {}}
            whileTap={!isCalculating ? { scale: 0.98 } : {}}
          >
            {isCalculating ? (
              <div className="flex items-center">
                <LoadingSpinner size={20} color="border-white/70" />
                <span className="ml-2">Calculating</span>
              </div>
            ) : (
              <>
                <Calculator className="mr-2 h-5 w-5" />
                Calculate
              </>
            )}
          </motion.button>
          
          <motion.button
            onClick={handleReset}
            className="flex items-center justify-center px-4 py-2 bg-gradient-to-r from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 dark:from-slate-700 dark:to-slate-600 dark:hover:from-slate-600 dark:hover:to-slate-500 text-gray-800 dark:text-white rounded-lg transition shadow-md"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <RefreshCw className="mr-2 h-5 w-5" />
            Reset
          </motion.button>
          
          <motion.button
            onClick={handleExport}
            className="flex items-center justify-center px-4 py-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white rounded-lg transition shadow-md"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Save className="mr-2 h-5 w-5" />
            Export
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ControlPanel;