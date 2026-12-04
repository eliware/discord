const destroyShutdownClient = async (client) => {
  if (typeof client.destroy === "function") await client.destroy();
};

export default destroyShutdownClient;
