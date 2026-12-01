import removeSignalHandlers from "./signal-handler-removal.mjs";
import removeProcessHandlers from "./process-handler-removal.mjs";

const cleanupShutdownHandlers = ({ signalRegistration, processHandlerRegistration }) => {
  try {
    removeSignalHandlers(signalRegistration);
  } finally {
    removeProcessHandlers(processHandlerRegistration);
  }
};

export default cleanupShutdownHandlers;
