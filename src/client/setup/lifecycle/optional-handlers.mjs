import setupOptionalHandlers from "../optional-handlers.mjs";

const registerClientOptionalHandlers = ({ options, log, cleanup, registrations, register }) =>
  setupOptionalHandlers({ options, log, cleanup, registrations, register });

export default registerClientOptionalHandlers;
