import { log as logger } from "@eliware/common/log";
import createDiscordClient from "./client/factory.mjs";
import createClientOptions from "./client/options/create.mjs";
import resolveClientPaths from "./client/paths.mjs";
import resolveClientCredentials from "./client/credentials.mjs";
import createClientLocaleStore from "./client/locale-store.mjs";
import setupClientShutdown from "./client/lifecycle/shutdown.mjs";
import initializeDiscord from "./initialize.mjs";
import validateContext from "./client/context-validation.mjs";
import registerOptionalHandlers from "./handler-registration.mjs";
import loginDiscordClient from "./client/login.mjs";
import createClientLogger from "./client/logger.mjs";
import runClientStartup from "./client/lifecycle/startup.mjs";

const createDiscord = async (options = {}) => {
  const {
    clientId,
    token,
    log = logger,
    intents,
    partials,
    context = {},
    clientOptions = {},
    enabled = true,
    signals = false,
    signalOptions = {},
    processHandlers = false,
    processHandlerOptions = {},
  } = options;
  const { localesDir, commandsDir, eventsDir } = resolveClientPaths(options);
  if (enabled === false) return null;
  const credentials = resolveClientCredentials({ clientId, token });
  validateContext(context);

  const localeStore = createClientLocaleStore();
  const client = createDiscordClient({
    options: createClientOptions(intents, partials, clientOptions),
  });
  const appLog = createClientLogger(log, credentials.clientId);
  const registrations = {};
  let cleanupEvents = () => {};
  const cleanup = setupClientShutdown({
    client,
    getCleanupEvents: () => cleanupEvents,
    clearLocalesFn: localeStore.clearLocales,
    registrations,
  });

  return runClientStartup({
    cleanup,
    start: async () => {
      registerOptionalHandlers({
        signals,
        signalOptions,
        processHandlers,
        processHandlerOptions,
        log: appLog,
        cleanup,
        registrations,
      });
      cleanupEvents = await initializeDiscord({
        client,
        clientId: credentials.clientId,
        token: credentials.token,
        localesDir,
        commandsDir,
        eventsDir,
        log: appLog,
        context,
        setupLocalesFn: localeStore.setupLocales,
      });
      await loginDiscordClient(client, credentials.token);
      return client;
    },
  });
};

export default createDiscord;
