/** Create the default localization behavior for event handlers. */
const createDefaultEventMessage = (log) => (locale, key, defaultMsg) => {
  log.warn(`Localization function not provided. Returning default message for ${key}.`);
  return defaultMsg || "An error occurred.";
};

export default createDefaultEventMessage;
