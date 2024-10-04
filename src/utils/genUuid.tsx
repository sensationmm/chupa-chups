export const genUuid = (): string => {
  let a = '';
  for (let b = 0; b < 32; b++) {
    const c = (16 * Math.random()) | 0;
    if (8 === b || 12 === b || 16 === b || 20 === b) a += '-';
    a += (12 === b ? 4 : 16 === b ? (c & 3) | 8 : c).toString(16);
  }
  return a;
};
