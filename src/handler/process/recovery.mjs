const recoverProcessRegistration = ({ error, registrations }) => {
  const registration = error?.registration;
  if (typeof registration?.removeHandlers === "function") {
    registrations.processHandlerRegistration = registration;
  }
};

export default recoverProcessRegistration;
