import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { readOperations } from "./operations.mjs";

const { corpus } = loadConfig();
const { schedule: { timezoneForm } } = readJson(fileURLToPath(new URL("config.json", import.meta.url)));
const exact = (object, keys) => object && typeof object === "object" && !Array.isArray(object) &&
  Object.keys(object).length === keys.length && keys.every(key => Object.hasOwn(object, key));
const valid = (condition, name) => {
  if (!condition) throw new Error("Invalid CLI schedule " + name);
};
const field = (rows, name) => rows?.find(member => member.name === name);
const sameSet = (a, b) => a.length === b.length && a.every(item => b.includes(item));
const unique = values => Array.isArray(values) && values.length > 0 && values.every(v => typeof v === "string" && v.trim()) &&
  new Set(values).size === values.length;

export function checkSchedules(root = repositoryRoot) {
  const config = readJson(path.join(root, corpus.cliSchedules));
  const operations = readOperations(root);
  valid(exact(config, ["defaults", "refreshable", "not_refreshable"]), "settings");
  const { defaults, refreshable, not_refreshable: direct } = config;
  valid(exact(defaults, ["time", "days", "enabled", "notify"]) && typeof defaults.time === "string" &&
    unique(defaults.days) && defaults.enabled === true, "defaults");
  const choices = (ref, returned) => {
    valid(Number.isSafeInteger(ref) && ref > 0, "enum reference");
    const doc = readJson(path.join(root, corpus.enumDirectory, String(ref), corpus.enumFiles.definition));
    valid(doc.id === ref && doc.type === "string" && unique(doc.values) && (returned || doc.closed === true), "enum");
    return doc.values;
  };
  const contract = id => readJson(path.join(root, id, corpus.contract));
  const fields = new Map();
  let weekdays;
  for (const [choice, kind, read, write] of [
    [refreshable, "refresh", "read_schedule", "set_schedule"],
    [direct, "directquery", "read_directquery_schedule", "set_directquery_schedule"],
  ]) {
    valid(exact(choice, ["kind", "read", "write"]) && choice.kind === kind && choice.read === read && choice.write === write, "route");
    for (const scope of ["workspace", "personal"]) {
      const reader = operations[read]?.[scope];
      const writer = operations[write]?.[scope];
      valid(reader && writer, "binding");
      const current = contract(reader.id);
      const update = contract(writer.id);
      const model = contract(operations.read_model[scope].id);
      valid(current.method === "GET" && update.method === "PATCH" && current.path === update.path &&
        current.path.startsWith(model.path + "/") && [current, update].every(c => c.plane === model.plane && c.host === model.host) &&
        current.response.variants.length === 1, "read and write pair");
      const source = readJson(path.join(root, writer.id, corpus.valueSource));
      const member = (slot, type) => {
        const address = writer.slots[slot];
        const name = /^body:[A-Za-z_]\w*\.([A-Za-z_]\w*)$/u.exec(address)?.[1];
        valid(name && (!fields.has(slot) || fields.get(slot) === name), "field " + slot);
        fields.set(slot, name);
        const input = field(update.body.members, address.slice(5));
        const output = field(current.response.variants[0].members, name);
        valid([input, output].every(m => m?.type === type && (type !== "array" || m.items?.type === "string")), "member " + slot);
        return [input, output];
      };
      const [days, listed] = member("days", "array");
      const allowed = choices(days.items.enum_ref, false);
      valid(sameSet(allowed, choices(listed.items.enum_ref, true)) && (!weekdays || sameSet(weekdays, allowed)) &&
        defaults.days.every(day => allowed.includes(day)), "day choices");
      weekdays = allowed;
      const [times] = member("times", "array");
      valid(typeof times.items.pattern === "string" && new RegExp(times.items.pattern, "u").test(defaults.time), "default time");
      member("timezone", "string");
      valid(source.members.find(m => m.member === writer.slots.timezone)?.form?.named === timezoneForm, "value source timezone");
      if (choice === refreshable) {
        member("enabled", "boolean");
        const [input, output] = member("notify", "string");
        valid(choices(input.enum_ref, false).includes(defaults.notify) && choices(output.enum_ref, true).includes(defaults.notify), "notification");
      } else valid(!Object.hasOwn(writer.slots, "enabled") && !Object.hasOwn(writer.slots, "notify"), "DirectQuery slots");
    }
  }
  return { schedulePairs: 4, scheduleDays: weekdays.length };
}
