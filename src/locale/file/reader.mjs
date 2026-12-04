import { log as logger } from "@eliware/common/log";
import resolveLocaleFileResult from "./reader-policy.mjs";
import readLocaleFileContent from "./read.mjs";

const readLocaleFile = ({
  file,
  localesDir,
  log = logger,
  readFile = readLocaleFileContent,
  fsLib,
}) => {
  try {
    const result = readFile({ file, localesDir, fsLib });
    return resolveLocaleFileResult({ file, result });
  } catch (error) {
    return resolveLocaleFileResult({ file, error, log });
  }
};

export default readLocaleFile;
