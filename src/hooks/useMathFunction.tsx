import { useState, useCallback, useEffect } from 'react';
import { create, all } from 'mathjs';
import { toast } from 'react-toastify';

// Create mathjs instance with all functions
const math = create(all);

interface Point {
  x: number;
  y: number;
}

interface FunctionData {
  x: number[];
  y: number[];
  z: number[][];
}

interface GradientVector {
  dx: number;
  dy: number;
  z: number;
}

interface TangentPlane {
  equation: string;
  data: {
    x: number[];
    y: number[];
    z: number[][];
  };
}

export const useMathFunction = (
  initialFunction: string,
  initialXRange: [number, number],
  initialYRange: [number, number],
  initialPoint: Point
) => {
  const [functionString, setFunctionString] = useState<string>(initialFunction);
  const [functionData, setFunctionData] = useState<FunctionData | null>(null);
  const [gradientVector, setGradientVector] = useState<GradientVector | null>(null);
  const [tangentPlane, setTangentPlane] = useState<TangentPlane | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [debugInfo, setDebugInfo] = useState<string | null>(null);

  // Function to generate x, y values based on ranges
  const generateGridValues = (
    range: [number, number],
    count: number = 50 // Increased for smoother surfaces
  ): number[] => {
    const [min, max] = range;
    const step = (max - min) / (count - 1);
    return Array.from({ length: count }, (_, i) => min + i * step);
  };

  // Function to safely evaluate the function at a point with better error handling
  const evaluateFunction = useCallback(
    (
      compiledFunction: math.EvalFunction | null,
      x: number,
      y: number
    ): { value: number | null; error?: string } => {
      try {
        // First check if the compiled function exists
        if (!compiledFunction) {
          return { 
            value: null, 
            error: `Cannot evaluate: compiledFunction is null` 
          };
        }
        
        // Handle mathjs compiled function which uses .evaluate() method
        if (typeof compiledFunction.evaluate === 'function') {
          const result = compiledFunction.evaluate({ x, y });
          
          // Check if result is a valid number
          if (result === undefined || result === null || !isFinite(result)) {
            return { 
              value: null, 
              error: `Invalid result at (${x.toFixed(2)}, ${y.toFixed(2)}): ${result}` 
            };
          }
          
          return { value: result };
        }
        
        // Handle direct function calls
        if (typeof compiledFunction === 'function') {
          const result = (compiledFunction as Function)({ x, y });
          
          // Check if result is a valid number
          if (result === undefined || result === null || !isFinite(result)) {
            return { 
              value: null, 
              error: `Invalid result at (${x.toFixed(2)}, ${y.toFixed(2)}): ${result}` 
            };
          }
          
          return { value: result };
        }
        
        return {
          value: null,
          error: `compiledFunction is not callable: ${typeof compiledFunction}`
        };
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        return { 
          value: null, 
          error: `Error at (${x.toFixed(2)}, ${y.toFixed(2)}): ${errorMsg}` 
        };
      }
    },
    []
  );

  // Function to safely compile a math expression with better error handling
  const compileExpression = useCallback(
    (expression: string): { compiled: math.EvalFunction | null; error?: string } => {
      if (!expression || typeof expression !== 'string' || expression.trim() === '') {
        return { compiled: null, error: 'Expression is empty or invalid' };
      }
      
      try {
        // Normalize and clean the expression
        const processedExpr = expression
          .trim()
          .replace(/\bx\^2\b/g, 'x^2')
          .replace(/\by\^2\b/g, 'y^2');
        
        // Test compilation
        const compiled = math.compile(processedExpr);
        
        // Math.js typically returns an object with an evaluate method
        if (typeof compiled !== 'function' && typeof compiled.evaluate !== 'function') {
          return { 
            compiled: null, 
            error: `Compilation produced an invalid result: ${typeof compiled}` 
          };
        }
        
        return { compiled: compiled as math.EvalFunction };
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        return { compiled: null, error: `Failed to compile expression: ${errorMsg}` };
      }
    },
    []
  );

  // Function to calculate the gradient at a point with improved error handling
  const calculateGradient = useCallback(
    (
      expression: string,
      point: Point
    ): { gradient: GradientVector | null; error?: string } => {
      try {
        // Parse the expression
        const parsedExpr = math.parse(expression);
        
        // Calculate partial derivatives
        const dfdx = math.derivative(parsedExpr, 'x');
        const dfdy = math.derivative(parsedExpr, 'y');
        
        // Evaluate at the point
        const dxValue = dfdx.evaluate({ x: point.x, y: point.y });
        const dyValue = dfdy.evaluate({ x: point.x, y: point.y });
        
        // Check for valid derivative values
        if (!isFinite(dxValue) || !isFinite(dyValue)) {
          return { 
            gradient: null, 
            error: `Gradient components are not finite at (${point.x.toFixed(2)}, ${point.y.toFixed(2)})` 
          };
        }
        
        // Evaluate the original function at this point
        let zValue;
        try {
          zValue = math.evaluate(expression, { x: point.x, y: point.y });
          if (!isFinite(zValue)) {
            return { 
              gradient: null, 
              error: `Function value is not finite at (${point.x.toFixed(2)}, ${point.y.toFixed(2)})` 
            };
          }
        } catch (evalErr) {
          return { 
            gradient: null, 
            error: `Cannot evaluate function at point (${point.x.toFixed(2)}, ${point.y.toFixed(2)})` 
          };
        }
        
        return {
          gradient: {
            dx: dxValue,
            dy: dyValue,
            z: zValue
          }
        };
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        return { gradient: null, error: `Error calculating gradient: ${errorMsg}` };
      }
    },
    []
  );

  // Function to calculate the tangent plane with improved error handling
  const calculateTangentPlane = useCallback(
    (
      gradient: GradientVector,
      point: Point,
      xRange: [number, number],
      yRange: [number, number]
    ): { plane: TangentPlane | null; error?: string } => {
      try {
        const { dx, dy, z } = gradient;
        
        // Tangent plane equation: z = z0 + dx*(x-x0) + dy*(y-y0)
        const x0 = point.x;
        const y0 = point.y;
        const z0 = z;
        
        // Equation in the form: z = a*x + b*y + c
        const a = dx;
        const b = dy;
        const c = z0 - dx * x0 - dy * y0;
        
        // Format the equation for display
        let equation = 'z = ';
        if (a !== 0) {
          equation += `${a.toFixed(4)}(x - ${x0.toFixed(2)})`;
        }
        if (b !== 0) {
          equation += a !== 0 ? ` + ${b.toFixed(4)}(y - ${y0.toFixed(2)})` : `${b.toFixed(4)}(y - ${y0.toFixed(2)})`;
        }
        equation += ` + ${z0.toFixed(4)}`;
        
        // Generate a surface for the tangent plane
        const xValues = generateGridValues(xRange, 15);
        const yValues = generateGridValues(yRange, 15);
        
        const zValues = yValues.map(y =>
          xValues.map(x => a * (x - x0) + b * (y - y0) + z0)
        );
        
        return {
          plane: {
            equation,
            data: {
              x: xValues,
              y: yValues,
              z: zValues
            }
          }
        };
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        return { plane: null, error: `Error calculating tangent plane: ${errorMsg}` };
      }
    },
    []
  );

  // Sample the function at a few points to check validity
  const validateFunction = useCallback(
    (
      fnString: string,
      xRange: [number, number],
      yRange: [number, number]
    ): { valid: boolean; error?: string } => {
      try {
        // First try to compile the expression
        const { compiled, error } = compileExpression(fnString);
        if (!compiled) {
          return { valid: false, error: error || "Failed to compile expression" };
        }
        
        // Test at several points in the domain
        const testPoints = [
          { x: xRange[0], y: yRange[0] },
          { x: xRange[1], y: yRange[0] },
          { x: xRange[0], y: yRange[1] },
          { x: xRange[1], y: yRange[1] },
          { x: (xRange[0] + xRange[1]) / 2, y: (yRange[0] + yRange[1]) / 2 },
        ];
        
        let validCount = 0;
        let firstError = '';
        
        for (const pt of testPoints) {
          const { value, error } = evaluateFunction(compiled, pt.x, pt.y);
          if (value !== null) {
            validCount++;
          } else if (!firstError && error) {
            firstError = error;
          }
        }
        
        // If not even one point is valid, return false
        if (validCount === 0) {
          return { 
            valid: false, 
            error: `Function appears to be undefined in the specified range. ${firstError}` 
          };
        }
        
        return { valid: true };
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        return { valid: false, error: `Function validation error: ${errorMsg}` };
      }
    },
    [compileExpression, evaluateFunction]
  );

  // Main function to calculate the function data, gradient, and tangent plane
  const calculate = useCallback(
    (
      fnString: string,
      xRange: [number, number],
      yRange: [number, number],
      point: Point
    ) => {
      setError(null);
      setDebugInfo(null);
      setIsCalculating(true);
      
      // Use setTimeout to allow UI to update before heavy calculations
      setTimeout(() => {
        try {
          // Safety checks on inputs
          if (!fnString || fnString.trim() === '') {
            throw new Error('Function expression cannot be empty');
          }
          
          // Validate ranges
          if (xRange[0] >= xRange[1] || yRange[0] >= yRange[1]) {
            throw new Error('Range min must be less than max');
          }
          
          // Validate function
          const { compiled, error: compileError } = compileExpression(fnString);
          if (!compiled) {
            throw new Error(compileError || 'Invalid function expression');
          }
          
          // Pre-validate function with some test points
          const { valid, error: validationError } = validateFunction(fnString, xRange, yRange);
          if (!valid) {
            throw new Error(validationError || 'Function is not valid in the specified range');
          }
          
          // Generate coordinate grids
          const xValues = generateGridValues(xRange);
          const yValues = generateGridValues(yRange);
          
          // For debugging - collect errors
          const evaluationErrors: string[] = [];
          let validPointsCount = 0;
          const totalPoints = xValues.length * yValues.length;
          
          // Calculate z values with better error recovery
          const zValues = yValues.map(y =>
            xValues.map(x => {
              const { value, error } = evaluateFunction(compiled, x, y);
              
              if (error && evaluationErrors.length < 5) {
                evaluationErrors.push(error);
              }
              
              if (value !== null) {
                validPointsCount++;
              }
              
              return value;
            })
          );
          
          // Set debug info
          setDebugInfo(`${validPointsCount}/${totalPoints} points are valid (${Math.round(validPointsCount/totalPoints*100)}%)`);
          
          // Check if we have enough valid data points
          const minValidPointsRatio = 0.05; // At least 5% of points should be valid
          if (validPointsCount < totalPoints * minValidPointsRatio) {
            const errorDetails = evaluationErrors.length > 0 
              ? `\nExample errors: ${evaluationErrors.slice(0, 3).join('; ')}` 
              : '';
            
            throw new Error(`Function resulted in too few valid points in the specified range (${validPointsCount}/${totalPoints})${errorDetails}`);
          }
          
          // Set the function data - we'll handle null values in the plotting component
          setFunctionData({
            x: xValues,
            y: yValues,
            z: zValues as number[][]
          });
          
          // Calculate gradient with better error handling
          const { gradient, error: gradientError } = calculateGradient(fnString, point);
          if (!gradient) {
            throw new Error(gradientError || 'Could not calculate gradient at the selected point');
          }
          setGradientVector(gradient);
          
          // Calculate tangent plane with better error handling
          const { plane, error: planeError } = calculateTangentPlane(gradient, point, xRange, yRange);
          if (!plane) {
            throw new Error(planeError || 'Could not calculate tangent plane at the selected point');
          }
          setTangentPlane(plane);
          
          // Show success toast
          toast.success('Calculations completed successfully!', {
            icon: 'OK' as any,
            className: 'bg-gradient-to-r from-green-500 to-teal-500'
          });
          
        } catch (err) {
          console.error('Calculation error:', err);
          const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
          setError(errorMessage);
          toast.error(`Error: ${errorMessage}`, {
            icon: '!' as any,
            className: 'bg-gradient-to-r from-red-500 to-red-600'
          });
          
          // Keep existing data if there's an error
          // So the UI doesn't go blank
        } finally {
          setIsCalculating(false);
        }
      }, 50); // Small delay to allow UI update
    },
    [compileExpression, evaluateFunction, calculateGradient, calculateTangentPlane, generateGridValues, validateFunction]
  );

  return {
    functionString,
    setFunctionString,
    functionData,
    gradientVector,
    tangentPlane,
    error,
    debugInfo,
    isCalculating,
    calculate
  };
};
