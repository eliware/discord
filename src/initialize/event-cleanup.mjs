import createAddedEventListenerCleanup from "../event/cleanup/added-listeners.mjs";

const setupEventCleanup = async ({ client, setupEventsFn, eventOptions }) => {
  const fallbackCleanup = createAddedEventListenerCleanup(client);
  try {
    const eventResult = await setupEventsFn(eventOptions);
    return {
      eventResult,
      cleanupEvents:
        typeof eventResult?.cleanup === "function" ? eventResult.cleanup : fallbackCleanup,
    };
  } catch (error) {
    fallbackCleanup();
    throw error;
  }
};

export default setupEventCleanup;
