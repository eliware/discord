import { path } from "@eliware/common/path";
import { readFileSync } from "fs";
import { log as logger } from "@eliware/common/log";
import reportLocaleFileFailure from "../failure-reporting.mjs";

const readLocaleFile = ({
  file,
  localesDir,
  fsLib = { readFileSync },
  log = logger,
  readFile = ({ file: name, localesDir: directory, fsLib: fileSystem }) =>
    fileSystem.readFileSync(path(directory, name), "utf8"),
}) => {
  try {
    const result = readFile({ file, localesDir, fsLib });
    return result && typeof result === "object" ? result : { file, content: result };
  } catch (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
};

export default readLocaleFile;
