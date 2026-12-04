import createLocaleLookup from "../locale/lookup.mjs";
import createLocaleStore from "../locale/store.mjs";
import setupClientLocales from "./locale/setup.mjs";

const createClientLocaleStore = () => {
  const store = createLocaleStore();
  const msg = createLocaleLookup(store.locales);
  return {
    msg,
    clearLocales: store.clearLocales,
    setupLocales: (options) =>
      setupClientLocales({
        options,
        locales: store.locales,
        clearLocalesFn: store.clearLocales,
        msg,
      }),
  };
};

export default createClientLocaleStore;
