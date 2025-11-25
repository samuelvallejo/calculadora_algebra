import React, { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import Visualization from './components/Visualization';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';
import { defaultFunction, defaultRanges, defaultPoint } from './utils/defaults';
import { useMathFunction } from './hooks/useMathFunction';
import MatrixCalculator from './components/MatrixCalculator';
import VectorCalculator from './components/VectorCalculator';
import LinearSystemSolver from './components/LinearSystemSolver';

type TabId = 'matrices' | 'vectores' | 'sistemas' | 'superficie';

const tabs: { id: TabId; label: string; description: string }[] = [
  { id: 'matrices', label: 'Matrices', description: 'Suma, resta, producto e inversa' },
  { id: 'vectores', label: 'Vectores', description: 'Producto punto, cruz y magnitudes' },
  { id: 'sistemas', label: 'Ecuaciones', description: 'Resolver Ax = b' },
  { id: 'superficie', label: 'Superficie 3D', description: 'Gradiente y plano tangente' },
];

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('matrices');
  const [xRange, setXRange] = useState(defaultRanges.x);
  const [yRange, setYRange] = useState(defaultRanges.y);
  const [selectedPoint, setSelectedPoint] = useState(defaultPoint);
  const [showMathHelp, setShowMathHelp] = useState(false);
  const [showExamples, setShowExamples] = useState(false);
  
  const { 
    functionString, 
    setFunctionString, 
    functionData, 
    gradientVector, 
    tangentPlane,
    error,
    isCalculating,
    calculate 
  } = useMathFunction(defaultFunction, xRange, yRange, selectedPoint);

  const handleCalculate = () => {
    calculate(functionString, xRange, yRange, selectedPoint);
  };

  const handlePointSelection = (point: { x: number, y: number, z: number }) => {
    setSelectedPoint({ x: point.x, y: point.y });
    calculate(functionString, xRange, yRange, { x: point.x, y: point.y });
  };

  useEffect(() => {
    calculate(functionString, xRange, yRange, selectedPoint);
  }, []);

  return (
    <ThemeProvider>
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 transition-colors duration-500">
        <Header />
        
        <main className="flex-grow p-4 lg:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg border text-sm shadow-sm transition ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white/80 dark:bg-slate-800/80 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-700 hover:border-blue-400'
                }`}
              >
                <div className="font-semibold">{tab.label}</div>
                <div className="text-xs opacity-80">{tab.description}</div>
              </button>
            ))}
          </div>

          {activeTab === 'superficie' ? (
            <div className="flex flex-col lg:flex-row gap-6">
              <ControlPanel
                functionString={functionString}
                setFunctionString={setFunctionString}
                xRange={xRange}
                setXRange={setXRange}
                yRange={yRange}
                setYRange={setYRange}
                selectedPoint={selectedPoint}
                setSelectedPoint={setSelectedPoint}
                onCalculate={handleCalculate}
                gradientVector={gradientVector}
                tangentPlane={tangentPlane}
                error={error}
                isCalculating={isCalculating}
                showExamples={showExamples}
                setShowExamples={setShowExamples}
                showMathHelp={showMathHelp}
                setShowMathHelp={setShowMathHelp}
              />
              
              <Visualization
                functionData={functionData}
                gradientVector={gradientVector}
                tangentPlane={tangentPlane}
                selectedPoint={selectedPoint}
                onPointSelected={handlePointSelection}
                isCalculating={isCalculating}
              />
            </div>
          ) : null}

          {activeTab === 'matrices' && <MatrixCalculator />}
          {activeTab === 'vectores' && <VectorCalculator />}
          {activeTab === 'sistemas' && <LinearSystemSolver />}
        </main>
        
        <Footer />
        <ToastContainer 
          position="bottom-right" 
          theme="colored" 
          closeButton={false}
          hideProgressBar={true}
          toastClassName="rounded-xl shadow-lg"
        />
      </div>
    </ThemeProvider>
  );
}

export default App;
