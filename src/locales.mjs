import sharedLocaleApi from "./locale/store/api.mjs";

export const { clearLocales, locales, msg } = sharedLocaleApi;
export { default as setupLocales } from "./locale/setup-api.mjs";
