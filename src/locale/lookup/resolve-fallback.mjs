import resolveLocaleFallback from "../fallback.mjs";
import resolveLookupAvailability from "./availability.mjs";

const resolveLookupFallback = ({ locales, locale }) => {
  const requestedLocale = resolveLookupAvailability({ locales, locale });
  const fallback = resolveLocaleFallback({ locale, available: requestedLocale !== undefined });
  return {
    locale: resolveLookupAvailability({ locales, locale: fallback.locale }),
    usedFallback: fallback.usedFallback,
  };
};

export default resolveLookupFallback;
