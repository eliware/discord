import resolveLocaleFallback from "../fallback.mjs";

const resolveLookupFallback = ({ locales, locale, log }) => {
  const fallback = resolveLocaleFallback(locales, locale);
  if (fallback.usedFallback) log.warn(`Locale "${locale}" does not exist. Use the default locale.`);
  if (!Object.hasOwn(locales, fallback.locale) || !locales[fallback.locale]) {
    log.error('Default locale "en-US" does not exist. Return the supplied text.');
    return undefined;
  }
  return fallback.locale;
};

export default resolveLookupFallback;
