import reportLocaleFileFailure from "../failure-reporting.mjs";
const readLocaleFileWithPolicy = ({ file, readFile, localesDir, fsLib, log }) => {
  try {
    return { result: readFile({ file, localesDir, fsLib }) };
  } catch (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
};

export default readLocaleFileWithPolicy;
