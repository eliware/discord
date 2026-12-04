const validatePurgeCredentials = ({ clientId, token, log }) => {
  if (clientId && token) return;
  log.error("DISCORD_TOKEN and DISCORD_CLIENT_ID must be set in your environment.");
  throw new Error("Missing credentials");
};

export default validatePurgeCredentials;
