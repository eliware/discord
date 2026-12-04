import createLocaleLookup from "./locale/lookup.mjs";
import sharedLocaleStore from "./locale/api.mjs";

export const { clearLocales, locales } = sharedLocaleStore;
export const msg = createLocaleLookup(locales);
export { default as setupLocales } from "./locale/setup-api.mjs";
