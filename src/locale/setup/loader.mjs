import { log as logger } from "@eliware/common/log";
import discoverLocaleFiles from "../discovery.mjs";
import readLocaleFiles from "../file-reader.mjs";
import loadLocaleDefinitions from "../definition-loader.mjs";
import replaceLocaleStore from "../store/setup.mjs";

const loadLocaleStore = ({
  localesDir,
  log = logger,
  fsLib,
  msg,
  locales: localeMaps,
  discoverFiles = discoverLocaleFiles,
  readFiles = readLocaleFiles,
  loadDefinitions = loadLocaleDefinitions,
  setupStore = replaceLocaleStore,
  clearLocalesFn,
}) => {
  const { files, localesDir: resolvedLocalesDir } = discoverFiles({ localesDir, fsLib });
  const contents = readFiles({ files, localesDir: resolvedLocalesDir, fsLib, log });
  const loaded = loadDefinitions({ files: contents, log });
  setupStore({ locales: localeMaps, loaded, clearLocalesFn });
  return { msg, loadedLocales: Object.keys(localeMaps) };
};

export default loadLocaleStore;
