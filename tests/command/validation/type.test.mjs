import { ApplicationCommandType } from "discord.js";
import validateCommandType from "../../../src/command/validation/type.mjs";

it("accepts chat input and omitted types", () => {
  expect(validateCommandType()).toBeNull();
  expect(validateCommandType(ApplicationCommandType.ChatInput)).toBeNull();
});

it("rejects other command types", () => {
  expect(validateCommandType(ApplicationCommandType.User)).toBe(
    "only chat input commands are supported",
  );
});
