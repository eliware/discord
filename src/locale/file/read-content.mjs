import { path } from "@eliware/common/path";
import localeFileSystem from "../file-system.mjs";

const readLocaleFileContent = ({ file, localesDir, fsLib = localeFileSystem }) =>
  fsLib.readFileSync(path(localesDir, file), "utf8");

export default readLocaleFileContent;
