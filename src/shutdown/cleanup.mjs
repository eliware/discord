import runFailureSafeCleanup from "./failure-safe-cleanup.mjs";
import createShutdownCleanupCallbacks from "./cleanup-callbacks.mjs";

const cleanupDiscordState = async (
  client,
  { cleanupEvents, clearLocalesFn, signalRegistration, processHandlerRegistration },
) => {
  const callbacks = createShutdownCleanupCallbacks({
    client,
    clearLocalesFn,
    signalRegistration,
    processHandlerRegistration,
  });
  return runFailureSafeCleanup({ cleanupEvents, ...callbacks });
};

export default cleanupDiscordState;
