import createLocaleLookup from "./lookup.mjs";
import sharedLocaleStore from "./api.mjs";
import setupLocaleStore from "./setup.mjs";

const { clearLocales, locales } = sharedLocaleStore;
const msg = createLocaleLookup(locales);

/**
 * Load locale JSON files from a folder.
 * @param {Object} [options] Locale setup options.
 * @param {string} [options.localesDir] Locale folder path.
 * @param {Object} [options.fsLib] File methods for tests.
 * @returns {{ msg: typeof msg, loadedLocales: string[] }} Message function and locale names.
 */
const setupLocales = (options = {}) =>
  setupLocaleStore({ ...options, clearLocalesFn: clearLocales, locales, msg });

export default setupLocales;
