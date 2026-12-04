import { path } from "@eliware/common/path";
import validateCommandDefinition from "../validation.mjs";
import validateDefinitionFilename from "./name-validation.mjs";

/** Parse and validate command definition files in order. */
function* loadCommandDefinitions({ files, commandsDir, fsLib, log }) {
  for (const file of files) {
    try {
      const definition = JSON.parse(fsLib.readFileSync(path(commandsDir, file), "utf8"));
      const validationError = validateCommandDefinition(definition);
      if (validationError) {
        log.error(`Invalid command definition for ${file}: ${validationError}`);
        continue;
      }
      const name = validateDefinitionFilename({ file, definition, log });
      if (!name) continue;
      yield { name, definition };
    } catch (error) {
      log.error(`Failed to load command definition for ${file}:`, error);
    }
  }
}

export default loadCommandDefinitions;
