import reportLookupAvailability from "./availability-reporting.mjs";

const resolveLookupAvailability = ({ locales, locale, fallback, log }) => {
  const available = Object.hasOwn(locales, fallback.locale) && Boolean(locales[fallback.locale]);
  reportLookupAvailability({ locale, usedFallback: fallback.usedFallback, available, log });
  return available ? fallback.locale : undefined;
};

export default resolveLookupAvailability;
