import { log as logger } from "@eliware/common/log";
import createDiscordClient from "./factory.mjs";
import createClientOptions from "./options/create.mjs";
import resolveClientPaths from "./paths.mjs";
import resolveClientCredentials from "./credentials.mjs";
import createClientLocaleStore from "./locale-store.mjs";
import setupClientShutdown from "./lifecycle/shutdown.mjs";
import validateContext from "./context-validation.mjs";
import createClientLogger from "./logger.mjs";

const setupDiscordClient = (options = {}) => {
  const {
    clientId,
    token,
    log = logger,
    intents,
    partials,
    context = {},
    clientOptions = {},
    enabled = true,
  } = options;
  const paths = resolveClientPaths(options);
  if (enabled === false) return null;
  const credentials = resolveClientCredentials({ clientId, token });
  validateContext(context);

  const localeStore = createClientLocaleStore();
  const client = createDiscordClient({
    options: createClientOptions(intents, partials, clientOptions),
  });
  const clientLog = createClientLogger(log, credentials.clientId);
  const registrations = {};
  let cleanupEvents = () => {};
  const cleanup = setupClientShutdown({
    client,
    getCleanupEvents: () => cleanupEvents,
    clearLocalesFn: localeStore.clearLocales,
    registrations,
  });

  return {
    ...paths,
    client,
    clientId: credentials.clientId,
    token: credentials.token,
    context,
    log: clientLog,
    localeStore,
    registrations,
    cleanup,
    setCleanupEvents: (cleanupFn) => {
      cleanupEvents = cleanupFn;
    },
  };
};

export default setupDiscordClient;
