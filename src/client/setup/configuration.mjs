import resolveClientSetupCredentials from "./configuration/credentials.mjs";
import validateClientSetupContext from "./configuration/context.mjs";
import createClientSetupOptions from "./configuration/options.mjs";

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
  const credentials = resolveClientSetupCredentials({ clientId, token });
  validateClientSetupContext(context);
  const resolvedOptions = createClientSetupOptions({ intents, partials, clientOptions });
  return { ...credentials, context, clientOptions: resolvedOptions };
};

export default resolveClientSetupConfiguration;
