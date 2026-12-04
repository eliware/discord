import { log as logger } from "@eliware/common/log";
import withLocaleFileFailureReporting from "../failure-reporting.mjs";
import readLocaleFileContent from "./read-content.mjs";

const readLocaleFile = ({
  file,
  localesDir,
  fsLib,
  log = logger,
  readFile = readLocaleFileContent,
}) =>
  withLocaleFileFailureReporting({
    file,
    log,
    read: () => readFile({ file, localesDir, fsLib }),
  });

export default readLocaleFile;
