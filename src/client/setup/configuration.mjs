import createClientOptions from "../options/create.mjs";
import resolveClientCredentials from "../credentials.mjs";
import validateContext from "../context/validation/index.mjs";

const resolveClientSetupConfiguration = (options = {}) => {
  const {
    clientId,
    token,
    context = {},
    enabled = true,
    intents,
    partials,
    clientOptions = {},
  } = options;
  if (enabled === false) return null;
  const credentials = resolveClientCredentials({ clientId, token });
  validateContext(context);
  const resolvedOptions = createClientOptions(intents, partials, clientOptions);
  return { ...credentials, context, clientOptions: resolvedOptions };
};

export default resolveClientSetupConfiguration;
