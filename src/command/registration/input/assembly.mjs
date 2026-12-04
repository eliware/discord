import resolveRegistrationConfig from "../environment.mjs";
import createRegistrationInput from "../input.mjs";

const assembleRegistrationInput = ({ options, log }) => ({
  ...createRegistrationInput(options, log),
  ...resolveRegistrationConfig(options),
});

export default assembleRegistrationInput;
