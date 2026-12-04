import { log as logger } from "@eliware/common/log";
import resolveRegistrationConfig from "./registration/environment.mjs";
import createRegistrationInput from "./registration/input.mjs";
import createValidatedRegistrationInput from "./registration/validated-input.mjs";
import createCommandRequest from "./registration/request.mjs";
import executeCommandRegistration from "./registration/execution.mjs";

const registerCommands = async (options = {}) => {
  const { log = logger, restClass, routes, requestFactory = createCommandRequest } = options;
  const input = createValidatedRegistrationInput({
    ...createRegistrationInput(options, log),
    ...resolveRegistrationConfig(options),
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
