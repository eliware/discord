import cleanupShutdownClient from "./client-cleanup.mjs";
import cleanupShutdownLocales from "./locale-cleanup.mjs";
import runFailureSafeCleanup from "./failure-safe-cleanup.mjs";

const cleanupDiscordState = async (
  client,
  { cleanupEvents, clearLocalesFn, signalRegistration, processHandlerRegistration },
) =>
  runFailureSafeCleanup({
    cleanupEvents,
    cleanupLocales: () => cleanupShutdownLocales(clearLocalesFn),
    cleanupClient: () =>
      cleanupShutdownClient(client, { signalRegistration, processHandlerRegistration }),
  });

export default cleanupDiscordState;
