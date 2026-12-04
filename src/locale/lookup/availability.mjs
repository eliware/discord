const resolveLookupAvailability = ({ locales, locale }) => {
  if (!Object.hasOwn(locales, locale) || !locales[locale]) return undefined;
  return locale;
};

export default resolveLookupAvailability;
