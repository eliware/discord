import { log as logger } from "@eliware/common/log";
import readLocaleFile from "./file/reader.mjs";
import loadLocaleFile from "./file/loader.mjs";

const loadLocaleFiles = ({
  files,
  localesDir,
  fsLib,
  log = logger,
  readFile = readLocaleFile,
  loadFile = loadLocaleFile,
}) => files.map((file) => loadFile({ file, localesDir, fsLib, log, readFile })).filter(Boolean);

export default loadLocaleFiles;
