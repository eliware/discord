import findShutdownPromise from "./shutdown/promise/lookup.mjs";
import storeShutdownPromise from "./shutdown/promise/store.mjs";
import cleanupDiscordState from "./shutdown/cleanup.mjs";

const shutdownPromises = new WeakMap();

const shutdownDiscord = (client, options = {}) => {
  if (!client) return Promise.resolve();
  const { cleanupEvents = () => {}, clearLocalesFn, registrations } = options;
  const existingPromise = findShutdownPromise({ client, shutdownPromises });
  if (existingPromise) return existingPromise;
  const shutdownPromise = Promise.resolve().then(() =>
    cleanupDiscordState(client, {
      cleanupEvents,
      clearLocalesFn,
      ...(registrations ?? options),
    }),
  );
  return storeShutdownPromise({ client, shutdownPromise, shutdownPromises });
};

export default shutdownDiscord;
