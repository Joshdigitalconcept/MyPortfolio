// Helper to check if it's birthday time!
export const isBirthday = () => {
  const today = new Date();
  // January is month 0 (0-indexed)
  return today.getMonth() === 0 && today.getDate() === 15;
};
