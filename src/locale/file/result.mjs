const normalizeLocaleFileResult = ({ file, result }) =>
  result && typeof result === "object" ? result : { file, content: result };

export default normalizeLocaleFileResult;
