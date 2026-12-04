import resolveLocaleFallback from "../fallback.mjs";
import resolveLookupAvailability from "./availability.mjs";

const resolveLookupFallback = ({ locales, locale }) => {
  const fallback = resolveLocaleFallback(locales, locale);
  const availableLocale = resolveLookupAvailability({ locales, fallback });
  return { locale: availableLocale, usedFallback: fallback.usedFallback };
};

export default resolveLookupFallback;
