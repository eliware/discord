import setupClientShutdown from "../lifecycle/shutdown.mjs";
import registerClientOptionalHandlers from "./optional/handler-registration.mjs";
import createClientLifecycleState from "./lifecycle/state.mjs";

const setupClientLifecycle = ({ client, clearLocalesFn, log, registerHandlers }) => {
  const state = createClientLifecycleState();
  const cleanup = setupClientShutdown({
    client,
    getCleanupEvents: state.getCleanupEvents,
    clearLocalesFn,
    registrations: state.registrations,
  });
  const registerOptionalHandlers = (options) =>
    registerClientOptionalHandlers({
      options,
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
