import { jest } from "@jest/globals";

const setupLocaleStore = jest.fn();
jest.unstable_mockModule("../../src/locale/setup.mjs", () => ({ default: setupLocaleStore }));

const setupLocales = (await import("../../src/locale/setup-api.mjs")).default;
const { default: sharedLocaleApi } = await import("../../src/locale/store/api.mjs");
const { clearLocales, locales, msg } = sharedLocaleApi;

it("connects the shared locale API to locale setup", () => {
  const options = { localesDir: "/app/locales" };

  setupLocales(options);

  expect(setupLocaleStore).toHaveBeenCalledWith({
    ...options,
    clearLocalesFn: clearLocales,
    locales,
    msg,
  });
});
