import { REST } from "@discordjs/rest";
import resolvePurgeRoute from "./route.mjs";
import reportPurgeSuccess from "./success-reporting.mjs";

const sendPurgeRequest = async ({
  clientId,
  token,
  guildId,
  log,
  resolveRoute = resolvePurgeRoute,
}) => {
  const rest = new REST({ version: "10" }).setToken(token);
  const route = resolveRoute({ clientId, guildId });
  await rest.put(route, { body: [] });
  reportPurgeSuccess({ guildId, log });
};

export default sendPurgeRequest;
