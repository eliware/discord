import loadLocaleSetupFiles from "./file/loader.mjs";
import createLocaleSetupFileOptions from "./file/options.mjs";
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
  const fileOptions = createLocaleSetupFileOptions({
    localesDir,
    fsLib,
    log,
    discoverFiles,
    readFiles,
    loadDefinitions,
  });
  const loaded = loadLocaleSetupFiles(fileOptions);
  return createLocaleStoreResult({
    locales: localeMaps,
    loaded,
    clearLocalesFn,
    msg,
    setupStore,
  });
};

export default loadLocaleStore;
