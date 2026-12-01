import createLocaleLookup from "./lookup.mjs";
import sharedLocaleStore from "./api.mjs";

const { clearLocales, locales } = sharedLocaleStore;
const publicLocaleApi = { clearLocales, locales, msg: createLocaleLookup(locales) };

export default publicLocaleApi;
