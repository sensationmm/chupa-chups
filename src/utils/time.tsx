export const msToMins = (ms: number) => {
  const minutes = Math.floor(ms / 60000);
  return Math.round(minutes);
};
