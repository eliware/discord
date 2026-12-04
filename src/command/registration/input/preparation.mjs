import { log as logger } from "@eliware/common/log";
import resolveRegistrationEnvironment from "./environment.mjs";
import createRegistrationInput from "../input.mjs";
import createValidatedRegistrationInput from "../validated-input.mjs";

const prepareRegistrationInput = (options = {}, log = options.log ?? logger) =>
  createValidatedRegistrationInput({
    ...createRegistrationInput(options, log),
    ...resolveRegistrationEnvironment(options),
  });

export default prepareRegistrationInput;
