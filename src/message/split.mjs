import selectSplitBoundary from "./split-boundary.mjs";

const splitMsg = (message, maxLength = 2000) => {
  if (typeof message !== "string") throw new TypeError("msg must be a string.");
  if (!Number.isInteger(maxLength) || maxLength < 1) {
    throw new RangeError("maxLength must be a positive integer.");
  }
  let remaining = message.trim();
  if (!remaining) return [];
  if (remaining.length <= maxLength) return [remaining];

  const chunks = [];
  while (remaining.length > maxLength) {
    const splitIndex = selectSplitBoundary(remaining, maxLength);
    chunks.push(remaining.slice(0, splitIndex).trim());
    remaining = remaining.slice(splitIndex).trim();
  }
  chunks.push(remaining);
  return chunks;
};

export default splitMsg;
