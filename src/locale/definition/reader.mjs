import validateLocaleDefinition from "./validation.mjs";
import reportLocaleFileFailure from "../report-failure.mjs";

const readLocaleDefinition = ({ file, content, log }) => {
  try {
    const locale = JSON.parse(content);
    validateLocaleDefinition(locale);
    return locale;
  } catch (error) {
    reportLocaleFileFailure({ file, error, log });
    return undefined;
  }
};

export default readLocaleDefinition;
