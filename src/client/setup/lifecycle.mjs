import setupClientShutdown from "../lifecycle/shutdown.mjs";

const setupClientLifecycle = ({ client, clearLocalesFn }) => {
  const registrations = {};
  let cleanupEvents = () => {};
  const cleanup = setupClientShutdown({
    client,
    getCleanupEvents: () => cleanupEvents,
    clearLocalesFn,
    registrations,
  });

  return {
    registrations,
    cleanup,
    setCleanupEvents: (cleanupFn) => {
      cleanupEvents = cleanupFn;
    },
  };
};

export default setupClientLifecycle;
