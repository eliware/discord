import { log as logger } from "@eliware/common/log";
import reportRegistrationInputFailure from "./reporting.mjs";

const validateRegistrationInput = (options = {}) => {
  const { commandDefs, log = logger } = options;
  const { clientId, token } = options;
  if (!token) {
    reportRegistrationInputFailure({ reason: "token", log });
    return undefined;
  }
  if (!clientId) {
    reportRegistrationInputFailure({ reason: "clientId", log });
    return undefined;
  }
  if (!commandDefs?.length) {
    reportRegistrationInputFailure({ reason: "commands", log });
    return undefined;
  }
  return { clientId, token, commandDefs };
};

export default validateRegistrationInput;
