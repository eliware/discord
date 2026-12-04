const readCommandDirectoryEntries = ({ commandsDir, fsLib }) => fsLib.readdirSync(commandsDir);

export default readCommandDirectoryEntries;
