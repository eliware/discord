import createDiscordClient from "../factory.mjs";
import createClientLocaleStore from "../locale-store.mjs";
import setupClientShutdown from "../lifecycle/shutdown.mjs";
import setupClientLogger from "./logger.mjs";

const setupClientInstance = ({ clientId, clientOptions, log }) => {
  const localeStore = createClientLocaleStore();
  const client = createDiscordClient({ options: clientOptions });
  const clientLog = setupClientLogger({ log, clientId });
  const registrations = {};
  let cleanupEvents = () => {};
  const cleanup = setupClientShutdown({
    client,
    getCleanupEvents: () => cleanupEvents,
    clearLocalesFn: localeStore.clearLocales,
    registrations,
  });

  return {
    client,
    log: clientLog,
    localeStore,
    registrations,
    cleanup,
    setCleanupEvents: (cleanupFn) => {
      cleanupEvents = cleanupFn;
    },
  };
};

export default setupClientInstance;
