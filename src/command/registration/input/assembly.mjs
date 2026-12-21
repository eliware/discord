import resolveRegistrationConfig from "./environment.mjs";

const assembleRegistrationInput = ({ options, log }) => ({
  ...options,
  log,
  ...resolveRegistrationConfig(options),
});

export default assembleRegistrationInput;
