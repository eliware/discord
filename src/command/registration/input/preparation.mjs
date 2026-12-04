import { log as logger } from "@eliware/common/log";
import validateRegistrationInput from "./validation.mjs";
import assembleRegistrationInput from "./assembly.mjs";

const prepareRegistrationInput = (options = {}, log = options.log ?? logger) =>
  validateRegistrationInput(assembleRegistrationInput({ options, log }));

export default prepareRegistrationInput;
