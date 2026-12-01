import captureEventSnapshot from "./capture-snapshot.mjs";
import removeAddedEventListeners from "./remove-added.mjs";

const createEventCleanup = (client) => {
  const existing = captureEventSnapshot(client);
  if (!existing) return () => {};
  return () => removeAddedEventListeners(client, existing);
};

export default createEventCleanup;
