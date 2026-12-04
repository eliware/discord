import lookupLocaleMessage from "../message.mjs";
import resolveLookupFallback from "./resolve-fallback.mjs";

const resolveLocaleLookupMessage = ({ locales, locale, key, defaultValue, log }) => {
  const fallback = resolveLookupFallback({ locales, locale });
  const { locale: resolvedLocale, usedFallback } = fallback;
  if (!resolvedLocale) return { message: defaultValue, usedFallback, available: false };
  return {
    message: lookupLocaleMessage({
      messageMap: locales[resolvedLocale],
      locale: resolvedLocale,
      key,
      defaultValue,
      log,
    }),
    usedFallback,
    available: true,
  };
};

export default resolveLocaleLookupMessage;
