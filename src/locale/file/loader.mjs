import readLocaleFile from "./reader.mjs";

const loadLocaleFile = ({ file, localesDir, fsLib, log, readFile }) =>
  readLocaleFile({ file, localesDir, fsLib, log, readFile });

export default loadLocaleFile;
