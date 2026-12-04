import readLocaleDirectoryWithPolicy from "./reader.mjs";
import localeDirectoryExists from "./existence.mjs";

const discoverLocaleDirectory = ({ localesDir, fsLib, readDirectory }) => {
  if (!localeDirectoryExists({ localesDir, fsLib })) return [];
  return readLocaleDirectoryWithPolicy({ localesDir, fsLib, readDirectory });
};

export default discoverLocaleDirectory;
