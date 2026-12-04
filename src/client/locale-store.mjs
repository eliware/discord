import createLocaleLookup from "../locale/lookup/create.mjs";
import createLocaleStore from "../locale/store/create.mjs";
import createClientLocaleSetup from "./locale/setup.mjs";

const createClientLocaleStore = () => {
  const store = createLocaleStore();
  const msg = createLocaleLookup(store.locales);
  const setupLocales = createClientLocaleSetup({
    locales: store.locales,
    clearLocalesFn: store.clearLocales,
    msg,
  });
  return {
    msg,
    clearLocales: store.clearLocales,
    setupLocales,
  };
};

export default createClientLocaleStore;
