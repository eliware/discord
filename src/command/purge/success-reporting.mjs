const reportPurgeSuccess = ({ guildId, log }) =>
  log.info(
    guildId
      ? `All application commands purged for guild ${guildId}.`
      : "All global application commands purged.",
  );

export default reportPurgeSuccess;
