import registerSignalHandlers from "./handler/signal-registration.mjs";
import registerProcessHandlers from "./handler/process/registration.mjs";
import recoverProcessRegistration from "./handler/process/recovery.mjs";

const registerOptionalHandlers = ({
  signals,
  signalOptions,
  processHandlers,
  processHandlerOptions,
  log,
  cleanup,
  registrations,
}) => {
  if (signals)
    registrations.signalRegistration = registerSignalHandlers({ signalOptions, log, cleanup });
  if (processHandlers) {
    try {
      registrations.processHandlerRegistration = registerProcessHandlers({
        processHandlerOptions,
        log,
      });
    } catch (error) {
      recoverProcessRegistration({ error, registrations });
      throw error;
    }
  }
};

export default registerOptionalHandlers;
