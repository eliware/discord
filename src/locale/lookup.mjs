import createLocaleMessageLookup from "./lookup/create.mjs";

/**
 * Create a message lookup function for a locale map.
 * @param {Object.<string, Object.<string, string>>} locales Locale messages.
 * @returns {Function} A function that returns a locale message or fallback text.
 */
const createLocaleLookup = (locales) => createLocaleMessageLookup(locales);

export default createLocaleLookup;
