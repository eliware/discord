import { path } from "@eliware/common/path";

const resolveDefaultLocalesDir = () => path(import.meta, "..", "..", "locales");

export default resolveDefaultLocalesDir;
