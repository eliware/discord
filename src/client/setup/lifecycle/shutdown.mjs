import setupClientShutdown from "../../lifecycle/shutdown.mjs";

const setupClientLifecycleShutdown = ({ client, state, clearLocalesFn }) =>
  setupClientShutdown({
    client,
    getCleanupEvents: state.getCleanupEvents,
    clearLocalesFn,
    registrations: state.registrations,
  });

export default setupClientLifecycleShutdown;
