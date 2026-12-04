const validateEventSetupResult = (result) => {
  if (!result || !Array.isArray(result.loadedEvents)) {
    throw new TypeError("setupEventsFn must return { loadedEvents, cleanup }.");
  }
  return result;
};

export default validateEventSetupResult;
