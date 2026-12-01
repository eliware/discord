import { jest } from "@jest/globals";

const loadLocaleStore = jest.fn();
jest.unstable_mockModule("../../src/locale/setup/loader.mjs", () => ({ default: loadLocaleStore }));

const setupLocaleStore = (await import("../../src/locale/setup.mjs")).default;

it("coordinates locale loading with the supplied options", () => {
  const options = { localesDir: "/locales" };
  setupLocaleStore(options);
  expect(loadLocaleStore).toHaveBeenCalledWith(options);
});

it("uses empty options when none are supplied", () => {
  loadLocaleStore.mockClear();
  setupLocaleStore();
  expect(loadLocaleStore).toHaveBeenCalledWith({});
});
