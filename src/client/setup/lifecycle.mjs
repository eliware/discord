import setupClientShutdown from "../lifecycle/shutdown.mjs";
import setupOptionalHandlers from "./optional-handlers.mjs";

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
    setupOptionalHandlers({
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
