import createCommandRequestClient from "./request-client.mjs";

const createCommandRequest = ({
  clientId,
  token,
  restClass,
  routes,
  requestClientFactory = createCommandRequestClient,
}) => {
  const clientOptions = { clientId, token };
  if (restClass !== undefined) clientOptions.restClass = restClass;
  if (routes !== undefined) clientOptions.routes = routes;
  const { rest, commandRoute, applicationCommandRoute } = requestClientFactory(clientOptions);
  return {
    getExistingCommands: () => rest.get(commandRoute),
    createCommand: (commandDef) => rest.post(commandRoute, { body: commandDef }),
    updateCommand: (commandId, commandDef) =>
      rest.patch(applicationCommandRoute(commandId), { body: commandDef }),
  };
};

export default createCommandRequest;
