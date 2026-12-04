const withLocaleFileFailureReporting = ({ file, log, read, error }) => {
  if (typeof read !== "function") {
    log.error(`Failed to load or parse locale file ${file}:`, error);
    return undefined;
  }
  try {
    return read();
  } catch (error) {
    log.error(`Failed to load or parse locale file ${file}:`, error);
    return undefined;
  }
};

export default withLocaleFileFailureReporting;
