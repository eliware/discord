import readLocaleDirectory from "../directory-reader.mjs";
import localeDirectoryExists from "./existence.mjs";

const discoverLocaleDirectory = ({ localesDir, fsLib, readDirectory = readLocaleDirectory }) => {
  try {
    if (!localeDirectoryExists({ localesDir, fsLib })) return [];
    return readDirectory({ localesDir, fsLib });
  } catch {
    return [];
  }
};

export default discoverLocaleDirectory;
