const markEventListenerAttachError = (error) => {
  error.eventListenerAttach = true;
  return error;
};

export default markEventListenerAttachError;
