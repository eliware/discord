import removeRegisteredHandlers from "../registration-removal.mjs";
import destroyShutdownClient from "./destruction.mjs";

const cleanupShutdownClient = async (
  client,
  { signalRegistration, processHandlerRegistration },
) => {
  try {
    try {
      removeRegisteredHandlers(signalRegistration);
    } finally {
      removeRegisteredHandlers(processHandlerRegistration);
    }
  } finally {
    await destroyShutdownClient(client);
  }
};

export default cleanupShutdownClient;
