import { path } from "@eliware/common/path";
import { readFileSync } from "fs";
import { log as logger } from "@eliware/common/log";
import reportLocaleFileFailure from "../failure-reporting.mjs";
import normalizeLocaleFileResult from "./result.mjs";

const readLocaleFile = ({
  file,
  localesDir,
  fsLib = { readFileSync },
  log = logger,
  readFile = ({ file: name, localesDir: directory, fsLib: fileSystem }) =>
    fileSystem.readFileSync(path(directory, name), "utf8"),
}) => {
  try {
    return normalizeLocaleFileResult({ file, result: readFile({ file, localesDir, fsLib }) });
  } catch (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
};

export default readLocaleFile;
