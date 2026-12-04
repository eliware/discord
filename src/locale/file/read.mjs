import { path } from "@eliware/common/path";
import { readFileSync } from "fs";
import { log as logger } from "@eliware/common/log";
import withLocaleFileFailureReporting from "../failure-reporting.mjs";

const readLocaleFile = ({ file, localesDir, fsLib = { readFileSync }, log = logger, readFile }) =>
  withLocaleFileFailureReporting({
    file,
    log,
    read: () =>
      readFile
        ? readFile({ file, localesDir, fsLib })
        : fsLib.readFileSync(path(localesDir, file), "utf8"),
  });

export default readLocaleFile;
