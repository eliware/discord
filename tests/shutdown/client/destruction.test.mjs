import { jest } from "@jest/globals";
import destroyShutdownClient from "../../../src/shutdown/client/destruction.mjs";

it("destroys a client when a destroy method exists", async () => {
  const destroy = jest.fn().mockResolvedValue(undefined);

  await destroyShutdownClient({ destroy });

  expect(destroy).toHaveBeenCalledTimes(1);
});

it("skips clients without a destroy method", async () => {
  await expect(destroyShutdownClient({})).resolves.toBeUndefined();
});
