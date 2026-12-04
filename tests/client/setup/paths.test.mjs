import { path } from "@eliware/common/path";
import resolveClientSetupPaths from "../../../src/client/setup/paths.mjs";

it("resolves paths through the client path helper", () => {
  expect(resolveClientSetupPaths({ rootDir: "/app" })).toEqual({
    localesDir: path("/app", "locales"),
    commandsDir: path("/app", "commands"),
    eventsDir: path("/app", "events"),
  });
});

it("uses default paths when no options are supplied", () => {
  expect(resolveClientSetupPaths()).toEqual({
    localesDir: expect.any(String),
    commandsDir: expect.any(String),
    eventsDir: expect.any(String),
  });
});
