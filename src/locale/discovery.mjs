import { path } from "@eliware/common/path";
import readLocaleDirectory from "./directory-reader.mjs";
import filterLocaleFiles from "./filter.mjs";

const discoverLocaleFiles = ({
  localesDir = path(import.meta, "..", "..", "locales"),
  fsLib,
  readDirectory = readLocaleDirectory,
} = {}) => {
  return filterLocaleFiles(readDirectory({ localesDir, fsLib }));
};

export default discoverLocaleFiles;
