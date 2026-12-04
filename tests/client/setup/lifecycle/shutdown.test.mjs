import setupClientLifecycleShutdown from "../../../../src/client/setup/lifecycle/shutdown.mjs";
import createClientLifecycleState from "../../../../src/client/setup/lifecycle/state.mjs";

it("wires lifecycle state into client shutdown", () => {
  const client = {};
  const state = createClientLifecycleState();

  const cleanup = setupClientLifecycleShutdown({ client, state, clearLocalesFn: () => {} });

  expect(client.shutdown).toBe(cleanup);
  expect(typeof cleanup).toBe("function");
});
