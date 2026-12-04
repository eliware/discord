const reportLookupAvailability = ({ locale, usedFallback, available, log }) => {
  if (usedFallback) log.warn(`Locale "${locale}" does not exist. Use the default locale.`);
  if (!available) log.error('Default locale "en-US" does not exist. Return the supplied text.');
};

export default reportLookupAvailability;
