import reportLocaleFileFailure from "./report-failure.mjs";

const withLocaleFileFailureReporting = ({ file, log, read }) => {
  try {
    return read();
  } catch (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
};

export default withLocaleFileFailureReporting;
