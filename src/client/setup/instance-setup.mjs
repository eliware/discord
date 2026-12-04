import createDiscordClient from "./client.mjs";
import createClientLocaleStore from "../locale-store.mjs";
import setupClientLogger from "./logger.mjs";
import setupClientLifecycle from "./lifecycle.mjs";

const setupClientInstance = ({ clientId, clientOptions, log }) => {
  const localeStore = createClientLocaleStore();
  const client = createDiscordClient({ options: clientOptions });
  const clientLog = setupClientLogger({ log, clientId });
  const lifecycle = setupClientLifecycle({
    client,
    clearLocalesFn: localeStore.clearLocales,
    log: clientLog,
  });

  return {
    client,
    log: clientLog,
    localeStore,
    ...lifecycle,
  };
};

export default setupClientInstance;
