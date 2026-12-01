import { path } from "@eliware/common/path";
import resolveClientPaths from "../../src/client/paths.mjs";

describe("resolveClientPaths", () => {
  it("uses the working directory when no options are supplied", () => {
    expect(resolveClientPaths()).toEqual({
      localesDir: path(process.cwd(), "locales"),
      commandsDir: path(process.cwd(), "commands"),
      eventsDir: path(process.cwd(), "events"),
    });
  });

  it("uses the working directory for default app folders", () => {
    expect(resolveClientPaths({ rootDir: "/app" })).toEqual({
      localesDir: path("/app", "locales"),
      commandsDir: path("/app", "commands"),
      eventsDir: path("/app", "events"),
    });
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
});
