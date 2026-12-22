const reportPurgeCredentialFailure = ({ log }) =>
  log.error("DISCORD_TOKEN and DISCORD_CLIENT_ID must be set in your environment.");

export default reportPurgeCredentialFailure;
