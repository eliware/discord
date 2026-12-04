import validateContext from "../../../../src/client/context/validation/index.mjs";
import validateContextPolicy from "../../../../src/client/context/validation/policy.mjs";

describe("validateContext", () => {
  it("rejects reserved fields and non-plain context", () => {
    expect(() => validateContext({ client: "bad" })).toThrow(
      "context cannot define reserved key: client",
    );
    expect(() => validateContext([])).toThrow("context must be a plain object.");
  });

  it("rejects framework fields reserved by the context policy", () => {
    expect(() => validateContextPolicy({ msg: "app message" })).toThrow(
      "context cannot define reserved key: msg",
    );
  });
});
