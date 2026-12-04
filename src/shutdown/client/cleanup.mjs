import removeSignalHandlers from "../signal-handler-removal.mjs";
import removeProcessHandlers from "../process-handler-removal.mjs";
import destroyShutdownClient from "./destruction.mjs";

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
    await destroyShutdownClient(client);
  }
};

export default cleanupShutdownClient;
