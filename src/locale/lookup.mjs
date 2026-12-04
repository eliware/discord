import { log as logger } from "@eliware/common/log";
import lookupLocaleMessage from "./message.mjs";
import resolveLookupFallback from "./lookup/resolve-fallback.mjs";

/**
 * Create a message lookup function for a locale map.
 * @param {Object.<string, Object.<string, string>>} locales Locale messages.
 * @returns {Function} A function that returns a locale message or fallback text.
 */
const createLocaleLookup =
  (locales) =>
  (locale, key, defaultValue = "An important error occurred.", log = logger) => {
    const resolvedLocale = resolveLookupFallback({ locales, locale, log });
    if (!resolvedLocale) return defaultValue;
    return lookupLocaleMessage({
      messageMap: locales[resolvedLocale],
      locale: resolvedLocale,
      key,
      defaultValue,
      log,
    });
  };

export default createLocaleLookup;
