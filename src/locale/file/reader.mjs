import { log as logger } from "@eliware/common/log";
import reportLocaleFileFailure from "../failure-reporting.mjs";
import normalizeLocaleFileResult from "./result.mjs";
import readLocaleFileContent from "./read.mjs";

const readLocaleFile = ({
  file,
  localesDir,
  log = logger,
  readFile = readLocaleFileContent,
  fsLib,
}) => {
  try {
    return normalizeLocaleFileResult({ file, result: readFile({ file, localesDir, fsLib }) });
  } catch (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
};

export default readLocaleFile;
