import validateCommandDefinition from "../validation.mjs";
import validateDefinitionFilename from "./definition/filename-policy.mjs";
import readCommandDefinition from "./definition/file-reader.mjs";

/** Parse and validate command definition files in order. */
function* loadCommandDefinitions({ files, commandsDir, fsLib, log }) {
  for (const file of files) {
    const definition = readCommandDefinition({ file, commandsDir, fsLib, log });
    if (!definition) continue;
    const validationError = validateCommandDefinition(definition);
    if (validationError) {
      log.error(`Invalid command definition for ${file}: ${validationError}`);
      continue;
    }
    const name = validateDefinitionFilename({ file, definition, log });
    if (!name) continue;
    yield { name, definition };
  }
}

export default loadCommandDefinitions;
