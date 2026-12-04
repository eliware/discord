const withLocaleFileFailureReporting = ({ file, log, read }) => {
  try {
    return read();
  } catch (error) {
    log.error(`Failed to load or parse locale file ${file}:`, error);
    return undefined;
  }
};

export default withLocaleFileFailureReporting;
