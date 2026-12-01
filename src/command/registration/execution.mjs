import { log as logger } from "@eliware/common/log";
import reportRegistrationError from "./error-reporting.mjs";
import reconcileCommands from "./reconcile.mjs";

const executeCommandRegistration = async ({
  commandDefs,
  requestFactory,
  requestOptions,
  log = logger,
  reconcile = reconcileCommands,
} = {}) => {
  try {
    const request = requestFactory(requestOptions);
    const existingCommands = await request.getExistingCommands();
    await reconcile({ commandDefs, existingCommands, request });
    log.debug(`Discord accepted ${commandDefs.length} commands.`);
    return true;
  } catch (error) {
    reportRegistrationError(log, error);
    return false;
  }
};

export default executeCommandRegistration;
