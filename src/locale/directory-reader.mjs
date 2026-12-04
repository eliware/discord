import { readdirSync } from "fs";

const readLocaleDirectory = ({ localesDir, fsLib = { readdirSync } } = {}) => {
  return fsLib.readdirSync(localesDir);
};

export default readLocaleDirectory;
