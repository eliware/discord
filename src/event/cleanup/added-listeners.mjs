import captureEventSnapshot from "./capture-snapshot.mjs";
import removeAddedEventListeners from "./remove-added.mjs";

const createAddedEventListenerCleanup = (client) => {
  const existing = captureEventSnapshot(client);
  if (!existing) return () => {};
  return () => removeAddedEventListeners({ client, existing });
};

export default createAddedEventListenerCleanup;
