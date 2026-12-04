import readLocaleDirectory from "../directory-reader.mjs";

const discoverLocaleDirectory = ({ localesDir, fsLib, readDirectory = readLocaleDirectory }) => {
  try {
    if (fsLib?.existsSync && !fsLib.existsSync(localesDir)) return [];
    return readDirectory({ localesDir, fsLib });
  } catch {
    return [];
  }
};

export default discoverLocaleDirectory;
