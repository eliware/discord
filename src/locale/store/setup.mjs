import storeLocaleDefinitions from "./definitions.mjs";

const replaceLocaleStore = ({
  locales,
  loaded,
  clearLocalesFn,
  storeDefinitions = storeLocaleDefinitions,
}) => {
  clearLocalesFn();
  storeDefinitions({ locales, loaded });
};

export default replaceLocaleStore;
