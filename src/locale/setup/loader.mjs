import loadLocaleSetupFiles from "./file-loader.mjs";
import createLocaleStoreResult from "./store-result.mjs";

const loadLocaleStore = ({
  localesDir,
  log,
  fsLib,
  msg,
  locales: localeMaps,
  discoverFiles,
  readFiles,
  loadDefinitions,
  setupStore,
  clearLocalesFn,
}) => {
  const loaded = loadLocaleSetupFiles({
    localesDir,
    fsLib,
    log,
    discoverFiles,
    readFiles,
    loadDefinitions,
  });
  return createLocaleStoreResult({
    locales: localeMaps,
    loaded,
    clearLocalesFn,
    msg,
    setupStore,
  });
};

export default loadLocaleStore;
