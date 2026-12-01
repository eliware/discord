/** Create the default event handler error behavior. */
const createDefaultEventErrorHandler = (log) => (error, eventName) =>
  log.error(`Event handler failed for ${eventName}:`, error);

export default createDefaultEventErrorHandler;
