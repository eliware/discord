import resolveRegistrationConfig from "./environment.mjs";

const createRegistrationInput = (options = {}, log) => ({
  ...options,
  ...resolveRegistrationConfig(options),
  log,
});

export default createRegistrationInput;
