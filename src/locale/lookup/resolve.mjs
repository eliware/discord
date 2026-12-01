import resolveLocaleFallback from "../fallback.mjs";
import lookupLocaleMessage from "../message.mjs";

const resolveLocaleLookup = ({ locales, locale, key, defaultValue, log }) => {
  const fallback = resolveLocaleFallback(locales, locale);
  if (fallback.usedFallback) log.warn(`Locale "${locale}" does not exist. Use the default locale.`);
  const resolvedLocale = fallback.locale;
  if (!Object.hasOwn(locales, resolvedLocale) || !locales[resolvedLocale]) {
    log.error(`Default locale "en-US" does not exist. Return the supplied text.`);
    return defaultValue;
  }
  return lookupLocaleMessage({
    messageMap: locales[resolvedLocale],
    locale: resolvedLocale,
    key,
    defaultValue,
    log,
  });
};

export default resolveLocaleLookup;
