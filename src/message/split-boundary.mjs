const selectSplitBoundary = (message, maxLength) => {
  const start = message.slice(0, maxLength);
  let splitIndex = start.lastIndexOf("\n");
  if (splitIndex === -1) splitIndex = start.lastIndexOf(".");
  if (splitIndex === -1 || splitIndex < 1) return maxLength;
  return splitIndex + 1;
};

export default selectSplitBoundary;
