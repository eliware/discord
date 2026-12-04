import { log as logger } from "@eliware/common/log";
import createClientLogger from "../logger.mjs";

const setupClientLogger = ({ log = logger, clientId }) => createClientLogger(log, clientId);

export default setupClientLogger;
