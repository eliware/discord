import { log as logger } from "@eliware/common/log";
import resolveRegistrationConfig from "./environment.mjs";

const validateRegistrationInput = (options = {}) => {
  const { commandDefs, log = logger } = options;
  const { clientId, token } = resolveRegistrationConfig(options);
  if (!token) {
    log.warn("DISCORD_TOKEN is not set. Skip command setup.");
    return undefined;
  }
  if (!clientId) {
    log.warn("DISCORD_CLIENT_ID is not set. Skip command setup.");
    return undefined;
  }
  if (!commandDefs?.length) {
    log.warn("No commands are available to send.");
    return undefined;
  }
  return { clientId, token, commandDefs };
};

export default validateRegistrationInput;
