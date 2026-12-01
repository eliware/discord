import { log as logger } from "@eliware/common/log";
import reportRegistrationError from "./registration/error-reporting.mjs";
import validateRegistrationInput from "./registration/input-validation.mjs";
import createCommandRequest from "./registration/request.mjs";
import reconcileCommands from "./registration/reconcile.mjs";

const registerCommands = async (options = {}) => {
  const { log = logger, restClass, routes, requestFactory = createCommandRequest } = options;
  const input = validateRegistrationInput({ ...options, log });
  if (!input) return false;
  const { clientId, token, commandDefs } = input;
  try {
    const request = requestFactory({ clientId, token, restClass, routes });
    const existingCommands = await request.getExistingCommands();
    await reconcileCommands({ commandDefs, existingCommands, request });
    log.debug(`Discord accepted ${commandDefs.length} commands.`);
    return true;
  } catch (error) {
    reportRegistrationError(log, error);
    return false;
  }
};

export default registerCommands;
