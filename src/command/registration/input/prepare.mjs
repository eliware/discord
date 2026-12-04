import createValidatedRegistrationInput from "../validated-input.mjs";
import assembleRegistrationInput from "./assembly.mjs";

const prepareValidatedRegistrationInput = ({ options, log }) =>
  createValidatedRegistrationInput(assembleRegistrationInput({ options, log }));

export default prepareValidatedRegistrationInput;
