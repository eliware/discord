const resolveLookupAvailability = ({ locales, fallback }) => {
  if (!Object.hasOwn(locales, fallback.locale) || !locales[fallback.locale]) return undefined;
  return fallback.locale;
};

export default resolveLookupAvailability;
