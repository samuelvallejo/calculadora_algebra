import React, { useRef, useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';
import type { Layout } from 'plotly.js';

interface VisualizationProps {
  functionData: any;
  gradientVector: { dx: number; dy: number; z: number } | null;
  tangentPlane: { equation: string; data: any } | null;
  selectedPoint: { x: number; y: number };
  onPointSelected: (point: { x: number; y: number; z: number }) => void;
  isCalculating: boolean;
}

const Visualization: React.FC<VisualizationProps> = ({
  functionData,
  gradientVector,
  tangentPlane,
  selectedPoint,
  onPointSelected,
  isCalculating
}) => {
  const plotRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRotating, setIsRotating] = useState(false);
  const [rotationInterval, setRotationInterval] = useState<ReturnType<typeof setInterval> | null>(null);

  // Helper function to find the closest value in an array
  function closestValue(array: number[], value: number) {
    return array.reduce((prev, curr) => 
      Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev
    );
  }

  // Track loading while new function data is being prepared
  useEffect(() => {
    setIsLoading(true);
    if (functionData) {
      setIsLoading(false);
    }
  }, [functionData]);

  const plots: any[] = [];

  if (functionData) {
    plots.push({
      ...functionData,
      type: 'surface',
      colorscale: [
        [0, 'rgb(17, 70, 127)'],
        [0.25, 'rgb(41, 125, 185)'],
        [0.5, 'rgb(87, 176, 219)'],
        [0.75, 'rgb(157, 211, 236)'],
        [1, 'rgb(220, 242, 255)']
      ],
      showscale: false,
      lighting: {
        ambient: 0.4,
        diffuse: 0.8,
        specular: 1,
        roughness: 0.5,
        fresnel: 0.8
      },
      contours: {
        z: {
          show: true,
          usecolormap: true,
          highlightcolor: "rgb(255,255,255)",
          project: { z: true }
        }
      }
    });
  }

  if (functionData && selectedPoint) {
    const z = functionData.z?.[
      functionData.y.indexOf(closestValue(functionData.y, selectedPoint.y))
    ]?.[
      functionData.x.indexOf(closestValue(functionData.x, selectedPoint.x))
    ];

    if (z !== undefined) {
      plots.push({
        x: [selectedPoint.x],
        y: [selectedPoint.y],
        z: [z],
        mode: 'markers',
        type: 'scatter3d',
        marker: {
          size: 8,
          color: 'rgb(255, 50, 50)',
          symbol: 'circle',
          opacity: 0.8,
          line: {
            color: 'rgb(255, 255, 255)',
            width: 1
          }
        },
        name: 'Selected Point'
      });
    }
  }

  if (gradientVector && functionData) {
    const startX = selectedPoint.x;
    const startY = selectedPoint.y;
    const startZ = gradientVector.z;

    plots.push({
      x: [startX, startX + gradientVector.dx / 5],
      y: [startY, startY + gradientVector.dy / 5],
      z: [startZ, startZ + Math.sqrt(gradientVector.dx ** 2 + gradientVector.dy ** 2) / 5],
      mode: 'lines+markers',
      type: 'scatter3d',
      line: {
        color: 'rgb(255, 120, 0)',
        width: 6
      },
      marker: {
        size: 4,
        color: 'rgb(255, 120, 0)'
      },
      name: 'Gradient Vector'
    });
  }

  if (tangentPlane) {
    plots.push({
      ...tangentPlane.data,
      type: 'surface',
      opacity: 0.7,
      colorscale: [
        [0, 'rgba(255, 200, 100, 0.5)'],
        [1, 'rgba(255, 165, 0, 0.5)']
      ],
      showscale: false,
      name: 'Tangent Plane'
    });
  }

  const handlePlotClick = (data: any) => {
    const point = data.points[0];
    if (point && point.x !== undefined && point.y !== undefined && point.z !== undefined) {
      onPointSelected({ x: point.x, y: point.y, z: point.z });
    }
  };

  const toggleRotation = () => {
    if (isRotating) {
      if (rotationInterval) {
        clearInterval(rotationInterval);
        setRotationInterval(null);
      }
    } else {
      const interval = setInterval(() => {
        const layout = plotRef.current?.el?._fullLayout;
        const camera = layout?.scene?._scene?.glplot?.camera;
        if (!plotRef.current || !layout || !camera) return;

        const eye = camera.eye;
        const newX = eye.x * Math.cos(0.01) - eye.y * Math.sin(0.01);
        const newY = eye.x * Math.sin(0.01) + eye.y * Math.cos(0.01);
        
        layout.scene.camera = {
          eye: { x: newX, y: newY, z: eye.z }
        };
        plotRef.current.redraw();
      }, 50);
      
      setRotationInterval(interval);
    }
    setIsRotating(!isRotating);
  };

  const layout: Partial<Layout> = {
    title: { text: '' },
    autosize: true,
    margin: { l: 0, r: 0, b: 0, t: 0 },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    scene: {
      aspectmode: 'cube',
      xaxis: { 
        title: { text: 'X' },
        gridcolor: 'rgba(200, 200, 200, 0.3)',
        zerolinecolor: 'rgba(200, 200, 200, 0.5)',
        backgroundcolor: 'rgba(255, 255, 255, 0.02)',
        showbackground: true
      },
      yaxis: { 
        title: { text: 'Y' },
        gridcolor: 'rgba(200, 200, 200, 0.3)',
        zerolinecolor: 'rgba(200, 200, 200, 0.5)',
        backgroundcolor: 'rgba(255, 255, 255, 0.02)',
        showbackground: true
      },
      zaxis: { 
        title: { text: 'Z' },
        gridcolor: 'rgba(200, 200, 200, 0.3)',
        zerolinecolor: 'rgba(200, 200, 200, 0.5)',
        backgroundcolor: 'rgba(255, 255, 255, 0.02)',
        showbackground: true
      },
      camera: {
        eye: { x: 1.5, y: 1.5, z: 1 }
      }
    }
  };

  const config = {
    responsive: true,
    displayModeBar: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['sendDataToCloud', 'lasso2d', 'select2d'] as any
  };

  useEffect(() => {
    const handleResize = () => {
      if (plotRef.current && plotRef.current.resizeHandler) {
        plotRef.current.resizeHandler();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rotationInterval) {
        clearInterval(rotationInterval);
      }
    };
  }, [rotationInterval]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full lg:w-2/3 h-[500px] md:h-[600px] bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-300 relative backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90 border border-gray-100 dark:border-gray-700"
    >
      {(isLoading || isCalculating) ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm z-10">
          <LoadingSpinner size={50} color="border-blue-600 dark:border-blue-400" />
          <p className="mt-4 text-gray-600 dark:text-gray-300 font-medium">
            {isLoading ? "Rendering 3D Surface..." : "Calculating..."}
          </p>
        </div>
      ) : (
        <>
          <Plot
            ref={plotRef}
            data={plots}
            layout={layout}
            config={config}
            style={{ width: '100%', height: '100%' }}
            onClick={handlePlotClick}
          />
          
          <div className="absolute bottom-4 right-4 flex gap-2">
            <motion.button
              onClick={toggleRotation}
              className={`p-2 rounded-full ${isRotating 
                ? 'bg-blue-600 text-white' 
                : 'bg-white dark:bg-slate-700 text-gray-800 dark:text-white'} 
                shadow-md transition-colors`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={isRotating ? "Stop rotation" : "Auto-rotate view"}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 16.7a9 9 0 1 1-17.5-3 9 9 0 0 1 17.5 3Z"/>
                <path d="M12 12v-2"/>
                <path d="M17.28 14.72 16 13.4"/>
                <path d="m2 22 3-3"/>
                <path d="m19 22 3-3"/>
                <path d="m22 19-3-3"/>
                <path d="m22 5-3 3"/>
                <path d="m19 2-3 3"/>
                <path d="m5 2-3 3"/>
                <path d="m2 5 3 3"/>
              </svg>
            </motion.button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default Visualization;
