import { path } from "@eliware/common/path";
import readLocaleDirectory from "./directory-reader.mjs";
import filterLocaleFiles from "./discovery/filter.mjs";

const discoverLocaleFiles = ({
  localesDir = path(import.meta, "..", "..", "locales"),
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
