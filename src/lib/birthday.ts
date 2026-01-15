// Helper to check if it's birthday time!
export const isBirthday = () => {
  const today = new Date();
  // November is month 10 (0-indexed)
  return today.getMonth() === 10 && today.getDate() === 19;
};
