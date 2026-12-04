import createLocaleLookup from "../lookup.mjs";
import createLocaleStore from "../store.mjs";

const store = createLocaleStore();
const sharedLocaleApi = {
  ...store,
  msg: createLocaleLookup(store.locales),
};

export default sharedLocaleApi;
