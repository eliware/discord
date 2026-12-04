import setupClientShutdown from "../lifecycle/shutdown.mjs";
import registerClientOptionalHandlers from "./lifecycle/optional-handlers.mjs";

const setupClientLifecycle = ({ client, clearLocalesFn, log, registerHandlers }) => {
  const registrations = {};
  let cleanupEvents = () => {};
  const cleanup = setupClientShutdown({
    client,
    getCleanupEvents: () => cleanupEvents,
    clearLocalesFn,
    registrations,
  });
  const registerOptionalHandlers = (options) =>
    registerClientOptionalHandlers({
      options,
      log,
      cleanup,
      registrations,
      register: registerHandlers,
    });

  return {
    registrations,
    cleanup,
    registerOptionalHandlers,
    setCleanupEvents: (cleanupFn) => {
      cleanupEvents = cleanupFn;
    },
  };
};

export default setupClientLifecycle;
