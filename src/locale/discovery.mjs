import { path } from "@eliware/common/path";
import readLocaleDirectory from "./directory-reader.mjs";
import filterLocaleFiles from "./discovery/filter.mjs";

const discoverLocaleFiles = ({
  localesDir = path(import.meta, "..", "..", "locales"),
  fsLib,
  readDirectory = readLocaleDirectory,
} = {}) => {
  const files = filterLocaleFiles(readDirectory({ localesDir, fsLib }));
  return { files, localesDir };
};

export default discoverLocaleFiles;
