import setupOptionalHandlers from "../optional/handlers.mjs";

const createOptionalHandlerRegistration =
  ({ log, cleanup, registrations, register }) =>
  (options) =>
    setupOptionalHandlers({ options, log, cleanup, registrations, register });

export default createOptionalHandlerRegistration;
