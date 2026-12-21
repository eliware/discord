const directoryExists = ({ directory, fsLib }) => {
  try {
    return !fsLib?.existsSync || fsLib.existsSync(directory);
  } catch {
    return false;
  }
};

export default directoryExists;
