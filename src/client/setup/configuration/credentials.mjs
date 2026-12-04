import resolveClientCredentials from "../../credentials.mjs";

const resolveClientSetupCredentials = ({ clientId, token }) =>
  resolveClientCredentials({ clientId, token });

export default resolveClientSetupCredentials;
