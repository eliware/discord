import isPlainObject from "../../../object-validation.mjs";
import validateContextPolicy from "../../context/validation/policy.mjs";

const validateClientSetupContext = (context) => {
  if (!isPlainObject(context)) throw new TypeError("context must be a plain object.");
  validateContextPolicy(context);
};

export default validateClientSetupContext;
