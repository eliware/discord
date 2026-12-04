const resolveClientSetupCredentials = ({ clientId, token }, environment = process.env) => {
  const resolvedClientId = clientId ?? environment.DISCORD_CLIENT_ID;
  const resolvedToken = token ?? environment.DISCORD_TOKEN;
  if (!resolvedClientId)
    throw new Error("DISCORD_CLIENT_ID is not set. Please check your .env file.");
  if (!resolvedToken) throw new Error("DISCORD_TOKEN is not set. Please check your .env file.");
  return { clientId: resolvedClientId, token: resolvedToken };
};

export default resolveClientSetupCredentials;
