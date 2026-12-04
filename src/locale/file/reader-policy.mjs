import reportLocaleFileFailure from "../failure-reporting.mjs";
import normalizeLocaleFileResult from "./result.mjs";

const resolveLocaleFileResult = ({ file, result, error, log }) => {
  if (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
  return normalizeLocaleFileResult({ file, result });
};

export default resolveLocaleFileResult;
