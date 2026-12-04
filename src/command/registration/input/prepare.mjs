import validateRegistrationInput from "./validation.mjs";
import assembleRegistrationInput from "./assembly.mjs";

const prepareValidatedRegistrationInput = ({ options, log }) =>
  validateRegistrationInput(assembleRegistrationInput({ options, log }));

export default prepareValidatedRegistrationInput;
