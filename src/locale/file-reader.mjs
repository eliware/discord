import { log as logger } from "@eliware/common/log";
import { path } from "@eliware/common/path";
import { readFileSync } from "fs";
import reportLocaleFileFailure from "./failure-reporting.mjs";

const readLocaleFiles = ({ files, localesDir, fsLib = { readFileSync }, log = logger }) =>
  files
    .map((file) => {
      try {
        return { file, content: fsLib.readFileSync(path(localesDir, file), "utf8") };
      } catch (error) {
        reportLocaleFileFailure({ file, error, log });
        return undefined;
      }
    })
    .filter(Boolean);

export default readLocaleFiles;
