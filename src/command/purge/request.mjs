import createPurgeClient from "./client.mjs";
import resolvePurgeRoute from "./route.mjs";
import reportPurgeSuccess from "./success-reporting.mjs";

const sendPurgeRequest = async ({
  clientId,
  token,
  guildId,
  log,
  createClient = createPurgeClient,
  resolveRoute = resolvePurgeRoute,
}) => {
  const rest = createClient({ token });
  const route = resolveRoute({ clientId, guildId });
  await rest.put(route, { body: [] });
  reportPurgeSuccess({ guildId, log });
};

export default sendPurgeRequest;
