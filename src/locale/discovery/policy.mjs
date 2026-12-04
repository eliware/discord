import filterLocaleFiles from "./filter.mjs";
import resolveLocaleDirectory from "./path.mjs";
import discoverLocaleDirectory from "./directory.mjs";

const discoverLocaleFilesByPolicy = ({ localesDir, fsLib, readDirectory } = {}) => {
  const resolvedLocalesDir = resolveLocaleDirectory(localesDir);
  const files = filterLocaleFiles(
    discoverLocaleDirectory({ localesDir: resolvedLocalesDir, fsLib, readDirectory }),
  );
  return { files, localesDir: resolvedLocalesDir };
};

export default discoverLocaleFilesByPolicy;
