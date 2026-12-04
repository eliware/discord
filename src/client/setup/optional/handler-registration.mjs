import registerOptionalHandlers from "./handlers.mjs";

const registerClientOptionalHandlers = ({ options, log, cleanup, registrations, register }) =>
  registerOptionalHandlers({ options, log, cleanup, registrations, register });

export default registerClientOptionalHandlers;
