import createLocaleLookup from "../lookup.mjs";

const assembleLocaleApi = (store) => ({
  ...store,
  msg: createLocaleLookup(store.locales),
});

export default assembleLocaleApi;
