import createPurgeClient from "./client.mjs";
import resolvePurgeRoute from "./route.mjs";

const sendPurgeRequest = async ({
  clientId,
  token,
  guildId,
  createClient = createPurgeClient,
  resolveRoute = resolvePurgeRoute,
}) => {
  const rest = createClient({ token });
  const route = resolveRoute({ clientId, guildId });
  await rest.put(route, { body: [] });
};

export default sendPurgeRequest;
