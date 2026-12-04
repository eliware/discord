import { log as logger } from "@eliware/common/log";
import validateRegistrationInput from "./validation.mjs";
import assembleRegistrationInput from "./assembly.mjs";
import reportRegistrationInputFailure from "./reporting.mjs";

const prepareRegistrationInput = (options = {}, log = options.log ?? logger) => {
  const input = assembleRegistrationInput({ options, log });
  const reason = validateRegistrationInput(input);
  if (reason) {
    reportRegistrationInputFailure({ reason, log });
    return undefined;
  }
  const { clientId, token, commandDefs } = input;
  return { clientId, token, commandDefs };
};

export default prepareRegistrationInput;
