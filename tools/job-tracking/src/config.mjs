import { fileURLToPath } from "node:url";
import { readJson } from "../../update-operations/lib/files.mjs";

export const settings = readJson(fileURLToPath(new URL("../config.json", import.meta.url)));
