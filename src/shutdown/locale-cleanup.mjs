import { clearLocales } from "../locale/api.mjs";

const cleanupShutdownLocales = (clearLocalesFn = clearLocales) => clearLocalesFn();

export default cleanupShutdownLocales;
