import { settings } from "../config.mjs";
import { say } from "../messages.mjs";

export const unknownKeys = (entry, allowed) => Object.keys(entry).filter((name) => !allowed.includes(name));
export const explained = (text) => typeof text === "string" && text.length >= settings.minimumReason;

export function checkKeys(id, entry, allowed, problems) {
  const extra = unknownKeys(entry, allowed);
  if (extra.length) problems.push(say("unknownKeys", { id, keys: extra.join(settings.words.list) }));
}
