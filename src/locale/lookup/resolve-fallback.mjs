import resolveLocaleFallback from "../fallback.mjs";
import resolveLookupAvailability from "./availability.mjs";
import reportLookupAvailability from "./availability-reporting.mjs";

const resolveLookupFallback = ({ locales, locale, log }) => {
  const fallback = resolveLocaleFallback(locales, locale);
  const availableLocale = resolveLookupAvailability({ locales, fallback });
  reportLookupAvailability({
    locale,
    usedFallback: fallback.usedFallback,
    available: availableLocale !== undefined,
    log,
  });
  return availableLocale;
};

export default resolveLookupFallback;
