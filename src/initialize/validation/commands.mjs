const validateCommandSetupResult = (result) => {
  if (
    !result ||
    (result.commandDefs !== undefined && !Array.isArray(result.commandDefs)) ||
    !result.commandHandlers ||
    typeof result.commandHandlers !== "object"
  ) {
    throw new TypeError("setupCommandsFn must return { commandDefs, commandHandlers }.");
  }
  return result.commandDefs ?? [];
};

export default validateCommandSetupResult;
