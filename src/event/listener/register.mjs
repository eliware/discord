const registerEventListener = ({ client, eventName, listener, listeners, attachmentError }) => {
  listeners.push([eventName, listener]);
  try {
    client.on(eventName, listener);
  } catch (error) {
    throw attachmentError.mark(error);
  }
};

export default registerEventListener;
