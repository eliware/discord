const normalizeLocaleFileResult = ({ file, result }) =>
  result === undefined
    ? undefined
    : result && typeof result === "object"
      ? result
      : { file, content: result };

export default normalizeLocaleFileResult;
