import isPlainObject from "../../../object-validation.mjs";
import validateContextPolicy from "./policy.mjs";

/** Validate application context and reserve framework-owned fields. */
const validateContext = (value) => {
  if (!isPlainObject(value)) throw new TypeError("context must be a plain object.");
  validateContextPolicy(value);
};

export default validateContext;
