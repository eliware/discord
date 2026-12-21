import readLocaleDirectoryWithPolicy from "./reader.mjs";
import directoryExists from "../../directory/existence.mjs";

const discoverLocaleDirectory = ({ localesDir, fsLib, readDirectory }) => {
  if (!directoryExists({ directory: localesDir, fsLib })) return [];
  return readLocaleDirectoryWithPolicy({ localesDir, fsLib, readDirectory });
};

export default discoverLocaleDirectory;
