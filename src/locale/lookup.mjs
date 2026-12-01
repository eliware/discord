import configureLocaleLookup from "./lookup/configuration.mjs";
import resolveLocaleLookup from "./lookup/resolve.mjs";

/**
 * Create a message lookup function for a locale map.
 * @param {Object.<string, Object.<string, string>>} locales Locale messages.
 * @returns {Function} A function that returns a locale message or fallback text.
 */
const createLocaleLookup = (locales) => (locale, key, defaultValue, log) =>
  resolveLocaleLookup({ locales, ...configureLocaleLookup(locale, key, defaultValue, log) });

export default createLocaleLookup;
