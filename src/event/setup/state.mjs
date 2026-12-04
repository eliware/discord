import cleanupEventListeners from "../listener-cleanup.mjs";

const createEventSetupState = (client) => {
  const loadedEvents = [];
  const listeners = [];
  const cleanup = () => cleanupEventListeners(client, listeners);

  return { loadedEvents, listeners, cleanup };
};

export default createEventSetupState;
