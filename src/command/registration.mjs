import { log as logger } from "@eliware/common/log";
import validateRegistrationInput from "./registration/input-validation.mjs";
import resolveRegistrationConfig from "./registration/environment.mjs";
import createCommandRequest from "./registration/request.mjs";
import executeCommandRegistration from "./registration/execution.mjs";

const registerCommands = async (options = {}) => {
  const { log = logger, restClass, routes, requestFactory = createCommandRequest } = options;
  const input = validateRegistrationInput({
    ...options,
    ...resolveRegistrationConfig(options),
    log,
  });
  if (!input) return false;
  const { clientId, token, commandDefs } = input;
  return executeCommandRegistration({
    commandDefs,
    requestFactory,
    requestOptions: { clientId, token, restClass, routes },
    log,
  });
};

export default registerCommands;
