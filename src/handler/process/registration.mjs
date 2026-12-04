import { registerHandlers } from "@eliware/common/errors";

const registerProcessHandlers = ({ processHandlerOptions, log }) =>
  registerHandlers({ ...processHandlerOptions, log });

export default registerProcessHandlers;
