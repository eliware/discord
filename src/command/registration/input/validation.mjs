const validateRegistrationInput = ({ clientId, token, commandDefs }) => {
  if (!token) return "token";
  if (!clientId) return "clientId";
  if (!commandDefs?.length) return "commands";
  return undefined;
};

export default validateRegistrationInput;
