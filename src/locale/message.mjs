const lookupLocaleMessage = ({ messageMap, locale, key, defaultValue, log }) => {
  if (!Object.hasOwn(messageMap, key)) {
    log.warn(`Key "${key}" is missing from locale "${locale}". Return the supplied text.`);
    return defaultValue;
  }
  return messageMap[key];
};

export default lookupLocaleMessage;
