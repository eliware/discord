const localeDirectoryExists = ({ localesDir, fsLib }) => {
  try {
    return !fsLib?.existsSync || fsLib.existsSync(localesDir);
  } catch {
    return false;
  }
};

export default localeDirectoryExists;
