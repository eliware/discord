import validateLocaleSetupResult from "../../../src/initialize/validation/locale.mjs";

it("accepts a locale setup result", () => {
  const result = { msg: () => "Hello", loadedLocales: ["en-US"] };
  expect(validateLocaleSetupResult(result)).toBe(result);
});

it("rejects an invalid locale setup result", () => {
  expect(() => validateLocaleSetupResult({})).toThrow(
    "setupLocalesFn must return { msg, loadedLocales }.",
  );
});
