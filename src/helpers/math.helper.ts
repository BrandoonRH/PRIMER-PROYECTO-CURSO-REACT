export const add = (a: number, b: number) => {
  const result = a + b;
  if (result < 0) return 0;
  return result;
};

export const res = (a: number, b: number) => {
  return a - b;
};

export const mult = (a: number, b: number) => {
  return a * b;
};

export const div = (a: number, b: number) => {
  return a / b;
};
