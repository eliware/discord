import resolveClientRoot from "../../../src/client/paths/root.mjs";

it("defaults to the working directory and preserves explicit roots", () => {
  expect(resolveClientRoot()).toBe(process.cwd());
  expect(resolveClientRoot("/app")).toBe("/app");
});
