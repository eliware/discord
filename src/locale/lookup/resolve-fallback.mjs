import resolveLocaleFallback from "../fallback.mjs";
import resolveLookupAvailability from "./availability.mjs";

const resolveLookupFallback = ({ locales, locale, log }) => {
  const fallback = resolveLocaleFallback(locales, locale);
  return resolveLookupAvailability({ locales, locale, fallback, log });
};

export default resolveLookupFallback;
