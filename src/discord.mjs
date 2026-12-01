import { log as logger } from "@eliware/common/log";
import { path } from "@eliware/common/path";
import createDiscordClient from "./client/factory.mjs";
import resolveClientCredentials from "./client/credentials.mjs";
import createClientLocaleStore from "./client/locale-store.mjs";
import setupClientShutdown from "./client/shutdown-setup.mjs";
import initializeDiscord from "./initialize.mjs";
import validateContext from "./context-validation.mjs";
import registerOptionalHandlers from "./handler-registration.mjs";
import loginDiscordClient from "./client/login.mjs";
import createClientLogger from "./client/logger.mjs";

const createDiscord = async ({
  clientId,
  token,
  log = logger,
  rootDir = process.cwd(),
  localesDir = path(rootDir, "locales"),
  commandsDir = path(rootDir, "commands"),
  eventsDir = path(rootDir, "events"),
  intents,
  partials,
  context = {},
  clientOptions = {},
  enabled = true,
  signals = false,
  signalOptions = {},
  processHandlers = false,
  processHandlerOptions = {},
} = {}) => {
  if (enabled === false) return null;
  const credentials = resolveClientCredentials({ clientId, token });
  validateContext(context);

  const localeStore = createClientLocaleStore();
  const client = createDiscordClient({ intents, partials, clientOptions });
  const appLog = createClientLogger(log, credentials.clientId);
  const registrations = {};
  let cleanupEvents = () => {};
  const cleanup = setupClientShutdown({
    client,
    getCleanupEvents: () => cleanupEvents,
    clearLocalesFn: localeStore.clearLocales,
    registrations,
  });

  try {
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
  } catch (error) {
    await cleanup();
    throw error;
  }
};

export default createDiscord;
