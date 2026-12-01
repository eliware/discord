import { log as logger } from "@eliware/common/log";
import readLocaleFile from "./file-reader.mjs";
import reportLocaleFileFailure from "./failure-reporting.mjs";

const loadLocaleFiles = ({ files, localesDir, fsLib, log = logger, readFile = readLocaleFile }) =>
  files
    .map((file) => {
      try {
        return readFile({ file, localesDir, fsLib });
      } catch (error) {
        reportLocaleFileFailure({ file, error, log });
        return undefined;
      }
    })
    .filter(Boolean);

export default loadLocaleFiles;
