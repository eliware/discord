import createLocaleSetupFileOptions from "../../../../src/locale/setup/file/options.mjs";

it("assembles the file loader options", () => {
  const options = {
    localesDir: "/locales",
    fsLib: {},
    log: {},
    discoverFiles: () => {},
    readFiles: () => {},
    loadDefinitions: () => {},
  };

  expect(createLocaleSetupFileOptions(options)).toEqual(options);
});

it("keeps omitted file helpers undefined", () => {
  expect(createLocaleSetupFileOptions({})).toEqual({
    localesDir: undefined,
    fsLib: undefined,
    log: undefined,
    discoverFiles: undefined,
    readFiles: undefined,
    loadDefinitions: undefined,
  });
});
