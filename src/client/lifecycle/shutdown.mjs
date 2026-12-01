import shutdownDiscord from "../../shutdown.mjs";

const setupClientShutdown = ({
  client,
  getCleanupEvents,
  clearLocalesFn,
  registrations,
  shutdown = shutdownDiscord,
}) => {
  const cleanup = () =>
    shutdown(client, {
      cleanupEvents: getCleanupEvents(),
      clearLocalesFn,
      registrations,
    });
  client.shutdown = cleanup;
  return cleanup;
};

export default setupClientShutdown;
