import createClientLocaleStore from "../locale-store.mjs";
import setupClientLogger from "../logging/setup.mjs";
import setupClientLifecycle from "./lifecycle.mjs";

const setupClientInstance = ({ client, clientId, log }) => {
  const localeStore = createClientLocaleStore();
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
