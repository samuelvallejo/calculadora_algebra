// Default values for the application
export const defaultFunction = 'x^2 + y^2';

export const defaultRanges = {
  x: [-5, 5] as [number, number],
  y: [-5, 5] as [number, number],
};

export const defaultPoint = {
  x: 1,
  y: 1,
};

// List of example functions for users to try
export const exampleFunctions = [
  { name: 'Paraboloid', value: 'x^2 + y^2' },
  { name: 'Saddle', value: 'x^2 - y^2' },
  { name: 'Sinusoidal', value: 'sin(x) * cos(y)' },
  { name: 'Exponential', value: 'exp(-x^2 - y^2)' },
  { name: 'Ripple', value: 'sin(sqrt(x^2 + y^2))' },
  { name: 'Hyperbolic', value: 'x*y / (x^2 + y^2 + 0.1)' },
  { name: 'Wave', value: 'sin(3*x) * cos(3*y) / 3' },
  { name: 'Cone', value: 'sqrt(x^2 + y^2)' },
];

// Mathematical constants available in expressions
export const mathConstants = [
  { name: 'pi', value: 'pi' },
  { name: "e (Euler's number)", value: 'e' },
  { name: 'phi (Golden ratio)', value: 'phi' },
  { name: 'Logarithm of 2', value: 'LN2' },
  { name: 'Logarithm of 10', value: 'LN10' },
];

// Mathematical functions available in expressions
export const mathFunctions = [
  { name: 'sin(x)', description: 'Sine function' },
  { name: 'cos(x)', description: 'Cosine function' },
  { name: 'tan(x)', description: 'Tangent function' },
  { name: 'exp(x)', description: 'Exponential function (e^x)' },
  { name: 'log(x)', description: 'Natural logarithm (base e)' },
  { name: 'log10(x)', description: 'Base-10 logarithm' },
  { name: 'sqrt(x)', description: 'Square root' },
  { name: 'abs(x)', description: 'Absolute value' },
  { name: 'pow(x,y)', description: 'Power function (x^y)' },
];
