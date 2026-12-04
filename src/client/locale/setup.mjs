import setupLocaleStore from "../../locale/setup.mjs";

const createClientLocaleSetup =
  ({ locales, clearLocalesFn, msg, setup = setupLocaleStore }) =>
  (options = {}) =>
    setup({ ...options, locales, clearLocalesFn, msg });

export default createClientLocaleSetup;
