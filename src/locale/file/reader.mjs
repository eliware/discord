import { log as logger } from "@eliware/common/log";
import normalizeLocaleFileResult from "./result.mjs";
import withLocaleFileFailureReporting from "../failure-reporting.mjs";
import readLocaleFileContent from "./read.mjs";

const readLocaleFile = ({
  file,
  localesDir,
  log = logger,
  readFile = readLocaleFileContent,
  fsLib,
}) =>
  withLocaleFileFailureReporting({
    file,
    log,
    read: () => normalizeLocaleFileResult({ file, result: readFile({ file, localesDir, fsLib }) }),
  });

export default readLocaleFile;
