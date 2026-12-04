import removeSignalHandlers from "./signal-handler-removal.mjs";
import removeProcessHandlers from "./process-handler-removal.mjs";

const cleanupShutdownClient = async (
  client,
  { signalRegistration, processHandlerRegistration },
) => {
  try {
    try {
      removeSignalHandlers(signalRegistration);
    } finally {
      removeProcessHandlers(processHandlerRegistration);
    }
  } finally {
    if (typeof client.destroy === "function") await client.destroy();
  }
};

export default cleanupShutdownClient;
