import { log as logger } from "@eliware/common/log";
import resolvePurgeConfig from "./environment.mjs";
import validatePurgeCredentials from "./validation.mjs";
import sendPurgeRequest from "./request.mjs";
import reportPurgeSuccess from "./reporting.mjs";
import reportPurgeCredentialFailure from "./credential-report.mjs";

const runPurgeCoordinator = async ({ clientId, token, guildId, log = logger } = {}) => {
  ({ clientId, token, guildId } = resolvePurgeConfig({ clientId, token, guildId }));
  try {
    validatePurgeCredentials({ clientId, token });
  } catch (error) {
    reportPurgeCredentialFailure({ log });
    throw error;
  }
  await sendPurgeRequest({ clientId, token, guildId });
  reportPurgeSuccess({ guildId, log });
};

export default runPurgeCoordinator;
