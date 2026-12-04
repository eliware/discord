import readLocaleDirectory from "../directory-reader.mjs";
import filterLocaleFiles from "./filter.mjs";
import resolveLocaleDirectory from "./directory.mjs";

const discoverLocaleFilesByPolicy = ({
  localesDir,
  fsLib,
  readDirectory = readLocaleDirectory,
} = {}) => {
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

export default discoverLocaleFilesByPolicy;
