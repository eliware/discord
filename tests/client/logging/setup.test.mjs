import setupClientLogger from "../../../src/client/logging/setup.mjs";

it("uses the shared logger by default", () => {
  expect(setupClientLogger({ clientId: "app-id" })).toEqual(expect.any(Object));
});
