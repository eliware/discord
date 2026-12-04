import createLocaleStore from "./create.mjs";
import createLocaleLookup from "../lookup.mjs";

const store = createLocaleStore();
const sharedLocaleApi = { ...store, msg: createLocaleLookup(store.locales) };

export default sharedLocaleApi;
