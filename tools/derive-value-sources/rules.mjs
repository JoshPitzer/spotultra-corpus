import { readJson } from "./files.mjs";

export const RULES = readJson(new URL("./client-instructions.json", import.meta.url));
