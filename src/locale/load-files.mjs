import { log as logger } from "@eliware/common/log";
import readLocaleFile from "./file/reader.mjs";
import readLocaleFileContent from "./file/read.mjs";

const loadLocaleFiles = ({
  files,
  localesDir,
  fsLib,
  log = logger,
  readFile = readLocaleFileContent,
  loadFile = readLocaleFile,
}) => files.map((file) => loadFile({ file, localesDir, fsLib, log, readFile })).filter(Boolean);

export default loadLocaleFiles;
