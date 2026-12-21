import localeFileSystem from "./file-system.mjs";

const readLocaleDirectory = ({ localesDir, fsLib = localeFileSystem } = {}) => {
  return fsLib.readdirSync(localesDir);
};

export default readLocaleDirectory;
