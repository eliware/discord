import { log as logger } from "@eliware/common/log";
import normalizeLocaleFileResult from "./result.mjs";
import readLocaleFileContent from "./read.mjs";

const readLocaleFile = ({ file, localesDir, log = logger, readFile, fsLib }) => {
  const result = readLocaleFileContent({ file, localesDir, fsLib, log, readFile });
  if (result === undefined) return undefined;
  return normalizeLocaleFileResult({ file, result });
};

export default readLocaleFile;
