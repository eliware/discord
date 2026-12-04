import readLocaleDirectory from "./directory-reader.mjs";
import filterLocaleFiles from "./discovery/filter.mjs";
import resolveDefaultLocalesDir from "./discovery/path.mjs";

const discoverLocaleFiles = ({
  localesDir = resolveDefaultLocalesDir(),
  fsLib,
  readDirectory = readLocaleDirectory,
} = {}) => {
  let files = [];
  try {
    if (!fsLib?.existsSync || fsLib.existsSync(localesDir)) {
      files = filterLocaleFiles(readDirectory({ localesDir, fsLib }));
    }
  } catch {
    files = [];
  }
  return { files, localesDir };
};

export default discoverLocaleFiles;
