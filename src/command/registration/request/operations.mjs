const createCommandRequestOperations = ({ rest, commandRoute, applicationCommandRoute }) => ({
  getExistingCommands: () => rest.get(commandRoute),
  createCommand: (commandDef) => rest.post(commandRoute, { body: commandDef }),
  updateCommand: (commandId, commandDef) =>
    rest.patch(applicationCommandRoute(commandId), { body: commandDef }),
});

export default createCommandRequestOperations;
