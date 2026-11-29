import { fill } from "../../update-operations/lib/template.mjs";
import { settings } from "./config.mjs";

export const say = (name, values) => fill(settings.messages[name], values);
