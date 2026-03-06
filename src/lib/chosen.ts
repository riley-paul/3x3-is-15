export type Choice = {
  a: number;
  b: number;
  c: number;
  d: number;
  e: number;
  f: number;
  g: number;
  h: number;
  i: number;
};

export const getDefaultChoice = (): Choice => ({
  a: 0,
  b: 0,
  c: 0,
  d: 0,
  e: 0,
  f: 0,
  g: 0,
  h: 0,
  i: 0,
});

// a b c
// d e f
// g h i

export const isWinningChoice = (chosen: Choice): boolean => {
  const { a, b, c, d, e, f, g, h, i } = chosen;
  return (
    a + b + c === 15 &&
    d + e + f === 15 &&
    g + h + i === 15 &&
    a + d + g === 15 &&
    b + e + h === 15 &&
    c + f + i === 15 &&
    a + e + i === 15
  );
};
