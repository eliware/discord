import cleanupEventListeners from "../listener-cleanup.mjs";

const createEventSetupCleanup =
  ({ client, listeners }) =>
  () =>
    cleanupEventListeners(client, listeners);

export default createEventSetupCleanup;
