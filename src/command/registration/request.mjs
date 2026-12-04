import createCommandRequestClient from "./request/client.mjs";
import createCommandRequestOperations from "./request/operations.mjs";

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
  return createCommandRequestOperations({ rest, commandRoute, applicationCommandRoute });
};

export default createCommandRequest;
