import setupClientLogger from "../../../src/client/setup/logger.mjs";

it("uses the shared logger by default", () => {
  expect(setupClientLogger({ clientId: "app-id" })).toEqual(expect.any(Object));
});
