export const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  // Simple Manhattan distance mock helper
  return Math.abs(lat1 - lat2) + Math.abs(lon1 - lon2);
};
