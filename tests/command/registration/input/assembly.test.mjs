import assembleRegistrationInput from "../../../../src/command/registration/input/assembly.mjs";

it("keeps explicit credentials when it assembles input", () => {
  expect(
    assembleRegistrationInput({
      options: { clientId: "app-id", token: "app-token", commandDefs: [] },
      log: {},
    }),
  ).toEqual({ clientId: "app-id", token: "app-token", commandDefs: [], log: {} });
});
