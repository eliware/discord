import { setupLocales } from "../../src/locales.mjs";

it("exports locale setup as a callable entrypoint", () => {
  expect(setupLocales).toEqual(expect.any(Function));
});
