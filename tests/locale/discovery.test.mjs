import { jest } from "@jest/globals";

const discoverLocaleFilesByPolicy = jest.fn();
jest.unstable_mockModule("../../src/locale/discovery/policy.mjs", () => ({
  default: discoverLocaleFilesByPolicy,
}));
const discoverLocaleFiles = (await import("../../src/locale/discovery.mjs")).default;

it("delegates locale discovery options to its policy", () => {
  const options = { localesDir: "/locales", fsLib: {} };

  discoverLocaleFiles(options);

  expect(discoverLocaleFilesByPolicy).toHaveBeenCalledWith(options);
});

it("uses empty options when none are supplied", () => {
  discoverLocaleFiles();
  expect(discoverLocaleFilesByPolicy).toHaveBeenCalledWith({});
});
