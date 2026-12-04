import setupDiscordClient from "./client/setup.mjs";
import initializeDiscord from "./initialize.mjs";
import registerOptionalHandlers from "./handler-registration.mjs";
import loginDiscordClient from "./client/login.mjs";
import runClientStartup from "./client/lifecycle/startup.mjs";

const createDiscord = async (options = {}) => {
  const {
    signals = false,
    signalOptions = {},
    processHandlers = false,
    processHandlerOptions = {},
  } = options;
  const setup = setupDiscordClient(options);
  if (setup === null) return null;

  return runClientStartup({
    cleanup: setup.cleanup,
    start: async () => {
      registerOptionalHandlers({
        signals,
        signalOptions,
        processHandlers,
        processHandlerOptions,
        log: setup.log,
        cleanup: setup.cleanup,
        registrations: setup.registrations,
      });
      setup.setCleanupEvents(
        await initializeDiscord({
          client: setup.client,
          clientId: setup.clientId,
          token: setup.token,
          localesDir: setup.localesDir,
          commandsDir: setup.commandsDir,
          eventsDir: setup.eventsDir,
          log: setup.log,
          context: setup.context,
          setupLocalesFn: setup.localeStore.setupLocales,
        }),
      );
      await loginDiscordClient(setup.client, setup.token);
      return setup.client;
    },
  });
};

export default createDiscord;
