import { jest } from "@jest/globals";
import getShutdownPromise from "../../src/shutdown/promise-cache.mjs";

it("returns one promise for each client", () => {
  const client = {};
  const createPromise = jest.fn(() => Promise.resolve());
  const first = getShutdownPromise(client, createPromise);

  expect(getShutdownPromise(client, createPromise)).toBe(first);
  expect(createPromise).toHaveBeenCalledTimes(1);
});
