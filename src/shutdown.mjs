import cacheShutdownPromise from "./shutdown/promise-cache.mjs";
import cleanupDiscordState from "./shutdown/cleanup.mjs";

const shutdownDiscord = (client, options = {}) => {
  if (!client) return Promise.resolve();
  const { cleanupEvents = () => {}, clearLocalesFn, registrations } = options;
  const existingPromise = cacheShutdownPromise(client);
  if (existingPromise) return existingPromise;
  const shutdownPromise = Promise.resolve().then(() =>
    cleanupDiscordState(client, {
      cleanupEvents,
      clearLocalesFn,
      ...(registrations ?? options),
    }),
  );
  return cacheShutdownPromise(client, shutdownPromise);
};

export default shutdownDiscord;
