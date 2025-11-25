import { create, all } from 'mathjs';

const math = create(all, { matrix: 'Array' });

const roundNumber = (value: number, precision = 4) => {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
};

export const formatMatrix = (matrix: number[][], precision = 4) =>
  matrix.map((row) => row.map((value) => roundNumber(value, precision)).join('\t')).join('\n');

export const formatVector = (vector: number[], precision = 4) =>
  vector.map((value) => roundNumber(value, precision)).join(', ');

export const parseMatrix = (input: string): number[][] => {
  const rows = input
    .trim()
    .split(/\r?\n/)
    .map((row) => row.trim())
    .filter(Boolean);

  if (rows.length === 0) {
    throw new Error('La matriz no puede estar vacia');
  }

  const matrix = rows.map((row, rowIndex) => {
    const values = row
      .split(/[,\s;]+/)
      .map((value) => value.trim())
      .filter(Boolean)
      .map((value) => Number(value));

    if (values.some((value) => Number.isNaN(value))) {
      throw new Error(`La fila ${rowIndex + 1} contiene valores no numericos`);
    }

    return values;
  });

  const columnCount = matrix[0]?.length ?? 0;
  if (!columnCount) {
    throw new Error('Cada fila debe tener al menos un numero');
  }

  const inconsistentRow = matrix.findIndex((row) => row.length !== columnCount);
  if (inconsistentRow !== -1) {
    throw new Error('Todas las filas deben tener la misma cantidad de columnas');
  }

  return matrix;
};

export const parseVector = (input: string): number[] => {
  const cleaned = input.trim();
  if (!cleaned) {
    throw new Error('El vector no puede estar vacio');
  }

  const values = cleaned
    .split(/[,\s;]+/)
    .map((value) => value.trim())
    .filter(Boolean)
    .map((value) => Number(value));

  if (values.some((value) => Number.isNaN(value))) {
    throw new Error('El vector contiene valores no numericos');
  }

  return values;
};

export const linalg = math;
