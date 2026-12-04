import createClientOptions from "../options/create.mjs";
import resolveClientPaths from "../paths.mjs";
import resolveClientCredentials from "../credentials.mjs";
import validateContext from "../context-validation.mjs";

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
  const paths = resolveClientPaths(options);
  if (enabled === false) return null;
  const credentials = resolveClientCredentials({ clientId, token });
  validateContext(context);
  const resolvedOptions = createClientOptions(intents, partials, clientOptions);
  return { ...paths, ...credentials, context, clientOptions: resolvedOptions };
};

export default resolveClientSetupConfiguration;
