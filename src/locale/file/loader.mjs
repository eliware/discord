import { log as logger } from "@eliware/common/log";
import readLocaleFile from "./reader.mjs";
import reportLocaleFileFailure from "../failure-reporting.mjs";

const loadLocaleFile = ({ file, localesDir, fsLib, log = logger, readFile = readLocaleFile }) => {
  try {
    return readFile({ file, localesDir, fsLib });
  } catch (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
};

export default loadLocaleFile;
