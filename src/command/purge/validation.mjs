const validatePurgeCredentials = ({ clientId, token }) => {
  if (clientId && token) return;
  throw new Error("Missing credentials");
};

export default validatePurgeCredentials;
