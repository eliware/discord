import readLocaleDirectory from "./directory-reader.mjs";
import filterLocaleFiles from "./discovery/filter.mjs";
import resolveLocaleDirectory from "./discovery/directory.mjs";

const discoverLocaleFiles = ({ localesDir, fsLib, readDirectory = readLocaleDirectory } = {}) => {
  const resolvedLocalesDir = resolveLocaleDirectory(localesDir);
  let files = [];
  try {
    if (!fsLib?.existsSync || fsLib.existsSync(resolvedLocalesDir)) {
      files = filterLocaleFiles(readDirectory({ localesDir: resolvedLocalesDir, fsLib }));
    }
  } catch {
    files = [];
  }
  return { files, localesDir: resolvedLocalesDir };
};

export default discoverLocaleFiles;
