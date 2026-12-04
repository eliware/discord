import prepareClientSetupPaths from "../../../src/client/setup/paths.mjs";

it("prepares client paths from setup options", () => {
  expect(prepareClientSetupPaths({ rootDir: "/app" })).toEqual({
    localesDir: expect.stringContaining("locales"),
    commandsDir: expect.stringContaining("commands"),
    eventsDir: expect.stringContaining("events"),
  });
});
