import { log as logger } from "@eliware/common/log";
import prepareValidatedRegistrationInput from "./prepare.mjs";

const prepareRegistrationInput = (options = {}, log = options.log ?? logger) =>
  prepareValidatedRegistrationInput({ options, log });

export default prepareRegistrationInput;
