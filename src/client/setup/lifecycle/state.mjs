const createClientLifecycleState = () => {
  const registrations = {};
  let cleanupEvents = () => {};

  return {
    registrations,
    getCleanupEvents: () => cleanupEvents,
    setCleanupEvents: (cleanupFn) => {
      cleanupEvents = cleanupFn;
    },
  };
};

export default createClientLifecycleState;
