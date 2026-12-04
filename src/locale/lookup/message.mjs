import lookupLocaleMessage from "../message.mjs";
import resolveLookupFallback from "./resolve-fallback.mjs";

const resolveLocaleLookupMessage = ({ locales, locale, key, defaultValue, log }) => {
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

export default resolveLocaleLookupMessage;
