const validateLocaleSetupResult = (result) => {
  if (!result || typeof result.msg !== "function" || !Array.isArray(result.loadedLocales)) {
    throw new TypeError("setupLocalesFn must return { msg, loadedLocales }.");
  }
  return result;
};

export default validateLocaleSetupResult;
