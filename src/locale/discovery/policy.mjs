import readLocaleDirectory from "../directory-reader.mjs";
import filterLocaleFiles from "./filter.mjs";
import { path } from "@eliware/common/path";

const discoverLocaleFilesByPolicy = ({
  localesDir,
  fsLib,
  readDirectory = readLocaleDirectory,
} = {}) => {
  const resolvedLocalesDir = localesDir ?? path(import.meta, "..", "..", "locales");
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
