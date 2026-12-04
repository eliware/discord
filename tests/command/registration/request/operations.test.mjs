import { jest } from "@jest/globals";
import createCommandRequestOperations from "../../../../src/command/registration/request/operations.mjs";

it("sends command requests through the REST client", async () => {
  const get = jest.fn().mockResolvedValue([]);
  const post = jest.fn().mockResolvedValue({});
  const patch = jest.fn().mockResolvedValue({});
  const rest = { get, post, patch };
  const commandDef = { name: "help" };
  const request = createCommandRequestOperations({
    rest,
    commandRoute: "/commands",
    applicationCommandRoute: (commandId) => `/commands/${commandId}`,
  });

  await request.getExistingCommands();
  await request.createCommand(commandDef);
  await request.updateCommand("help-id", commandDef);

  expect(get).toHaveBeenCalledWith("/commands");
  expect(post).toHaveBeenCalledWith("/commands", { body: commandDef });
  expect(patch).toHaveBeenCalledWith("/commands/help-id", { body: commandDef });
});
