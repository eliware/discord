import { REST } from "@discordjs/rest";
import resolvePurgeRoute from "./route.mjs";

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
  log.info(
    guildId
      ? `All application commands purged for guild ${guildId}.`
      : "All global application commands purged.",
  );
};

export default sendPurgeRequest;
