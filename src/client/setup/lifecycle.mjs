import createClientLifecycleState from "./lifecycle/state.mjs";
import setupClientLifecycleShutdown from "./lifecycle/shutdown.mjs";
import createOptionalHandlerRegistration from "./lifecycle/optional-handlers.mjs";

const setupClientLifecycle = ({ client, clearLocalesFn, log, registerHandlers }) => {
  const state = createClientLifecycleState();
  const cleanup = setupClientLifecycleShutdown({
    client,
    state,
    clearLocalesFn,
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
