import publicLocaleApi from "./locale/public-api.mjs";

export const { clearLocales, locales, msg } = publicLocaleApi;
export { default as setupLocales } from "./locale/setup-api.mjs";
