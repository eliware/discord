import isEventListenerAdded from "./is-added.mjs";

const removeAddedEventListeners = (client, existing) => {
  for (const name of client.eventNames()) {
    for (const listener of client.listeners(name)) {
      if (!isEventListenerAdded(name, listener, existing)) continue;
      client.off(name, listener);
    }
  }
};

export default removeAddedEventListeners;
