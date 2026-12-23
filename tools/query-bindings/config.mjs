import { fileURLToPath } from "node:url";
import { fill } from "../shared/template.mjs";
import { readJson } from "../update-operations/lib/files.mjs";

export const settings = readJson(fileURLToPath(new URL("config.json", import.meta.url)));

export const say = (name, values) => fill(settings.messages[name], values);
