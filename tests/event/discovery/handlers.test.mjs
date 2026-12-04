import { jest } from "@jest/globals";
import loadEventHandlers from "../../../src/event/discovery/handlers.mjs";

it("loads each event and keeps valid handlers", async () => {
  const ready = jest.fn();
  const log = { error: jest.fn(), warn: jest.fn() };
  const loadHandler = jest.fn().mockResolvedValueOnce(ready).mockResolvedValueOnce(undefined);
  const files = [
    { file: "ready.mjs", eventName: "ready" },
    { file: "invalid.mjs", eventName: "invalid" },
  ];

  await expect(
    loadEventHandlers({ files, eventsDir: "/events", importFn: jest.fn(), log, loadHandler }),
  ).resolves.toEqual([{ eventName: "ready", handler: ready }]);
  expect(loadHandler).toHaveBeenCalledTimes(2);
});
