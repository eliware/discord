import registerOptionalHandlers from "../../../handler-registration.mjs";

const setupOptionalHandlers = ({
  options,
  log,
  cleanup,
  registrations,
  register = registerOptionalHandlers,
}) => {
  const {
    signals = false,
    signalOptions = {},
    processHandlers = false,
    processHandlerOptions = {},
  } = options;
  register({
    signals,
    signalOptions,
    processHandlers,
    processHandlerOptions,
    log,
    cleanup,
    registrations,
  });
};

export default setupOptionalHandlers;
