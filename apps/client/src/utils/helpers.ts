export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export const truncateText = (text: string, limit: number) => {
  if (text.length <= limit) return text;
  return text.substring(0, limit) + '...';
};
