import { log as logger } from "@eliware/common/log";
import resolveRegistrationConfig from "../environment.mjs";
import createRegistrationInput from "../input.mjs";
import createValidatedRegistrationInput from "../validated-input.mjs";

const prepareRegistrationInput = (options = {}, log = options.log ?? logger) =>
  createValidatedRegistrationInput({
    ...createRegistrationInput(options, log),
    ...resolveRegistrationConfig(options),
  });

export default prepareRegistrationInput;
