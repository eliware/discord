import cleanupShutdownClient from "./client/cleanup.mjs";
import cleanupShutdownLocales from "./locale-cleanup.mjs";

const createShutdownCleanupCallbacks = ({
  client,
  clearLocalesFn,
  signalRegistration,
  processHandlerRegistration,
}) => ({
  cleanupLocales: () => cleanupShutdownLocales(clearLocalesFn),
  cleanupClient: () =>
    cleanupShutdownClient(client, { signalRegistration, processHandlerRegistration }),
});

export default createShutdownCleanupCallbacks;
