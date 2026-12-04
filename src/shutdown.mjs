import getShutdownPromise from "./shutdown/promise-cache.mjs";
import cleanupDiscordState from "./shutdown/cleanup.mjs";

const shutdownDiscord = (client, options = {}) => {
  if (!client) return Promise.resolve();
  const { cleanupEvents = () => {}, clearLocalesFn, registrations } = options;
  return getShutdownPromise(client, () =>
    Promise.resolve().then(() =>
      cleanupDiscordState(client, {
        cleanupEvents,
        clearLocalesFn,
        ...(registrations ?? options),
      }),
    ),
  );
};

export default shutdownDiscord;
