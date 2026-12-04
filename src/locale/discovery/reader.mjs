import readLocaleDirectory from "../directory-reader.mjs";

const readLocaleDirectoryWithPolicy = ({
  localesDir,
  fsLib,
  readDirectory = readLocaleDirectory,
}) => {
  try {
    return readDirectory({ localesDir, fsLib });
  } catch {
    return [];
  }
};

export default readLocaleDirectoryWithPolicy;
