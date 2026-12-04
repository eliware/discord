import setupClientShutdown from "../lifecycle/shutdown.mjs";
import createClientLifecycleState from "./lifecycle/state.mjs";
import createOptionalHandlerRegistration from "./lifecycle/optional-handlers.mjs";

const setupClientLifecycle = ({ client, clearLocalesFn, log, registerHandlers }) => {
  const state = createClientLifecycleState();
  const cleanup = setupClientShutdown({
    client,
    getCleanupEvents: state.getCleanupEvents,
    clearLocalesFn,
    registrations: state.registrations,
  });
  const registerOptionalHandlers = createOptionalHandlerRegistration({
    log,
    cleanup,
    registrations: state.registrations,
    register: registerHandlers,
  });

  return {
    registrations: state.registrations,
    cleanup,
    registerOptionalHandlers,
    setCleanupEvents: state.setCleanupEvents,
  };
};

export default setupClientLifecycle;
