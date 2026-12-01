import replaceLocaleStore from "../store/setup.mjs";

const createLocaleStoreResult = ({
  locales,
  loaded,
  clearLocalesFn,
  msg,
  setupStore = replaceLocaleStore,
}) => {
  setupStore({ locales, loaded, clearLocalesFn });
  return { msg, loadedLocales: Object.keys(locales) };
};

export default createLocaleStoreResult;
