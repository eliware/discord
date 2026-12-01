import cleanupShutdownHandlers from "./handler-cleanup.mjs";

const cleanupShutdownClient = async (
  client,
  { signalRegistration, processHandlerRegistration },
) => {
  try {
    cleanupShutdownHandlers({ signalRegistration, processHandlerRegistration });
  } finally {
    if (typeof client.destroy === "function") await client.destroy();
  }
};

export default cleanupShutdownClient;
