const localeDirectoryExists = ({ localesDir, fsLib }) =>
  !fsLib?.existsSync || fsLib.existsSync(localesDir);

export default localeDirectoryExists;
