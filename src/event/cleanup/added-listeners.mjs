import captureEventSnapshot from "./capture-snapshot.mjs";

const createAddedEventListenerCleanup = (client) => {
  const existing = captureEventSnapshot(client);
  if (!existing) return () => {};
  return () => {
    for (const name of client.eventNames()) {
      for (const listener of client.listeners(name)) {
        if (existing.get(name)?.includes(listener)) continue;
        client.off(name, listener);
      }
    }
  };
};

export default createAddedEventListenerCleanup;
