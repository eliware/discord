import validateRegistrationInput from "./input-validation.mjs";
import createRegistrationInput from "./input.mjs";

const createValidatedRegistrationInput = (options, log) =>
  validateRegistrationInput(createRegistrationInput(options, log));

export default createValidatedRegistrationInput;
