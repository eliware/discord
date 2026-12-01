import { registerSignals } from "@eliware/common/signals";
import createSignalCleanupHook from "../signal-cleanup.mjs";

const registerSignalHandlers = ({ signalOptions, log, cleanup }) =>
  registerSignals({
    ...signalOptions,
    log,
    exit: false,
    shutdownHook: createSignalCleanupHook(cleanup, signalOptions.shutdownHook),
  });

export default registerSignalHandlers;
