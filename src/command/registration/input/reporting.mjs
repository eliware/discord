const reportRegistrationInputFailure = ({ reason, log }) => {
  if (reason === "token") log.warn("DISCORD_TOKEN is not set. Skip command setup.");
  if (reason === "clientId") log.warn("DISCORD_CLIENT_ID is not set. Skip command setup.");
  if (reason === "commands") log.warn("No commands are available to send.");
};

export default reportRegistrationInputFailure;
