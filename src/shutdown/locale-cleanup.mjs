import sharedLocaleStore from "../locale/api.mjs";

const { clearLocales } = sharedLocaleStore;

const cleanupShutdownLocales = (clearLocalesFn = clearLocales) => clearLocalesFn();

export default cleanupShutdownLocales;
