import { readdirSync } from "fs";

const readLocaleDirectory = ({ localesDir, fsLib = { readdirSync } } = {}) => {
  try {
    if (fsLib.existsSync && !fsLib.existsSync(localesDir)) return [];
    return fsLib.readdirSync(localesDir);
  } catch {
    return [];
  }
};

export default readLocaleDirectory;
