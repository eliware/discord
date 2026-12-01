const captureEventSnapshot = (client) => {
  if (
    typeof client?.eventNames !== "function" ||
    typeof client.listeners !== "function" ||
    typeof client.off !== "function"
  ) {
    return undefined;
  }
  return new Map(client.eventNames().map((name) => [name, client.listeners(name)]));
};

export default captureEventSnapshot;
