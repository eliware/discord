import { log as logger } from "@eliware/common/log";
import resolveLocaleLookupMessage from "./lookup/message.mjs";

/**
 * Create a message lookup function for a locale map.
 * @param {Object.<string, Object.<string, string>>} locales Locale messages.
 * @returns {Function} A function that returns a locale message or fallback text.
 */
const createLocaleLookup =
  (locales) =>
  (locale, key, defaultValue = "An important error occurred.", log = logger) => {
    return resolveLocaleLookupMessage({
      locales,
      locale,
      key,
      defaultValue,
      log,
    });
  };

export default createLocaleLookup;
