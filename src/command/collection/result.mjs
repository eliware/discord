const createCommandCollectionResult = (commands) =>
  commands.reduce(
    (result, { name, definition, handler }) => {
      result.commandDefs.push(definition);
      result.commandHandlers[name] = handler;
      return result;
    },
    { commandDefs: [], commandHandlers: Object.create(null) },
  );

export default createCommandCollectionResult;
