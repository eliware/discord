import createLocaleStore from "../store.mjs";
import assembleLocaleApi from "./api-assembly.mjs";

const store = createLocaleStore();
const sharedLocaleApi = assembleLocaleApi(store);

export default sharedLocaleApi;
