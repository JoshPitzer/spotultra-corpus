import { readFileSync } from "node:fs";
import { fill } from "../../shared/template.mjs";

const settings = JSON.parse(readFileSync(new URL("../diagnostics.json", import.meta.url), "utf8"));

export const { checkNames, corpusFlag } = settings;
export const say = (key, values = {}) => fill(settings.messages[key], values);
