import { log as logger } from "@eliware/common/log";
import discoverLocaleFiles from "../../discovery.mjs";
import loadLocaleFiles from "../../load-files.mjs";
import loadLocaleDefinitions from "../../definition/loader.mjs";

const loadLocaleSetupFiles = ({
  localesDir,
  log = logger,
  fsLib,
  discoverFiles = discoverLocaleFiles,
  readFiles = loadLocaleFiles,
  loadDefinitions = loadLocaleDefinitions,
}) => {
  const { files, localesDir: resolvedLocalesDir } = discoverFiles({ localesDir, fsLib });
  const contents = readFiles({ files, localesDir: resolvedLocalesDir, fsLib, log });
  return loadDefinitions({ files: contents, log });
};

export default loadLocaleSetupFiles;
