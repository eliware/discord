import lookupLocaleMessage from "../message.mjs";
import resolveLookupFallback from "./resolve-fallback.mjs";
import reportLookupAvailability from "./fallback-reporting.mjs";

const resolveLocaleLookupMessage = ({ locales, locale, key, defaultValue, log }) => {
  const fallback = resolveLookupFallback({ locales, locale });
  const { locale: resolvedLocale, usedFallback } = fallback;
  reportLookupAvailability({ locale, usedFallback, available: resolvedLocale !== undefined, log });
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
