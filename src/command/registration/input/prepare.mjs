import resolveRegistrationConfig from "../environment.mjs";
import createRegistrationInput from "../input.mjs";
import createValidatedRegistrationInput from "../validated-input.mjs";

const prepareValidatedRegistrationInput = ({ options, log }) =>
  createValidatedRegistrationInput({
    ...createRegistrationInput(options, log),
    ...resolveRegistrationConfig(options),
  });

export default prepareValidatedRegistrationInput;
