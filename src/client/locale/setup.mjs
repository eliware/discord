import setupLocaleStore from "../../locale/setup.mjs";

const setupClientLocales = ({ options, locales, clearLocalesFn, msg, setup = setupLocaleStore }) =>
  setup({ ...options, locales, clearLocalesFn, msg });

export default setupClientLocales;
