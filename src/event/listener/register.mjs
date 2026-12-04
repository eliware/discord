const registerEventListener = ({ client, eventName, listener, listeners, markAttachmentError }) => {
  listeners.push([eventName, listener]);
  try {
    client.on(eventName, listener);
  } catch (error) {
    throw markAttachmentError(error);
  }
};

export default registerEventListener;
