import { log as logger } from "@eliware/common/log";
import normalizeLocaleFileResult from "./result.mjs";
import readLocaleFileWithPolicy from "./reader-policy.mjs";
import readLocaleFileContent from "./read.mjs";

const readLocaleFile = ({
  file,
  localesDir,
  log = logger,
  readFile = readLocaleFileContent,
  fsLib,
}) => {
  const readResult = readLocaleFileWithPolicy({ file, readFile, localesDir, fsLib, log });
  if (!readResult) return undefined;
  return normalizeLocaleFileResult({ file, result: readResult.result });
};

export default readLocaleFile;
