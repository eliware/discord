const storeLocaleDefinitions = ({ locales, loaded }) => {
  for (const [name, locale] of loaded) {
    Object.defineProperty(locales, name, {
      value: locale,
      configurable: true,
      enumerable: true,
      writable: true,
    });
  }
};

export default storeLocaleDefinitions;
