const removeAddedEventListeners = ({ client, existing }) => {
  for (const name of client.eventNames()) {
    for (const listener of client.listeners(name)) {
      if (existing.get(name)?.includes(listener)) continue;
      client.off(name, listener);
    }
  }
};

export default removeAddedEventListeners;
