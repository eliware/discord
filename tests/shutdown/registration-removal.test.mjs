import { jest } from "@jest/globals";
import removeRegisteredHandlers from "../../src/shutdown/registration-removal.mjs";

it("removes registered handlers", () => {
  const removeHandlers = jest.fn();
  removeRegisteredHandlers({ removeHandlers });
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});

it("supports an absent registration", () => {
  expect(removeRegisteredHandlers()).toBeUndefined();
});
