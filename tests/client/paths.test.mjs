import { path } from "@eliware/common/path";
import resolveClientPaths from "../../src/client/paths.mjs";

describe("resolveClientPaths", () => {
  it.each([
    [
      undefined,
      path(process.cwd(), "locales"),
      path(process.cwd(), "commands"),
      path(process.cwd(), "events"),
    ],
    [
      { rootDir: "/app" },
      path("/app", "locales"),
      path("/app", "commands"),
      path("/app", "events"),
    ],
  ])("uses default app folders for %s", (options, localesDir, commandsDir, eventsDir) => {
    expect(resolveClientPaths(options)).toEqual({ localesDir, commandsDir, eventsDir });
  });

  it("preserves explicit folder paths", () => {
    expect(
      resolveClientPaths({
        rootDir: "/app",
        localesDir: "/data/locales",
        commandsDir: "/data/commands",
        eventsDir: "/data/events",
      }),
    ).toEqual({
      localesDir: "/data/locales",
      commandsDir: "/data/commands",
      eventsDir: "/data/events",
    });
  });

  it("prepares client paths from setup options", () => {
    expect(resolveClientPaths({ rootDir: "/app" })).toEqual({
      localesDir: path("/app", "locales"),
      commandsDir: path("/app", "commands"),
      eventsDir: path("/app", "events"),
    });
  });
});
