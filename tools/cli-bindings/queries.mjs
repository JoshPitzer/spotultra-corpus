import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson, readText, serializeJson } from "../update-operations/lib/files.mjs";
import { readOperations } from "./operations.mjs";

const { corpus } = loadConfig();
const shapes = ["tables", "columns", "measures", "relationships"];
const exact = (value, keys) => value && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const word = value => typeof value === "string" && /^[A-Za-z_]\w*$/u.test(value) && !["constructor", "__proto__", "prototype"].includes(value);

function checkShape(name, query) {
  const prefix = "EVALUATE SELECTCOLUMNS(INFO.VIEW." + name.toUpperCase() + "(), ";
  if (typeof query !== "string" || !query.startsWith(prefix) || !query.endsWith(")")) throw new Error("Invalid model query " + name);
  const pairs = query.slice(prefix.length, -1).split(", ");
  const names = new Set();
  for (let i = 0; i < pairs.length; i += 2) {
    const alias = /^"([A-Za-z_]\w*)"$/u.exec(pairs[i])?.[1];
    if (!word(alias) || pairs[i + 1] !== "[" + alias + "]" || names.has(alias)) throw new Error("Invalid model query column " + name);
    names.add(alias);
  }
}

function collection(members, type) {
  const arrays = members?.filter(m => m.type === "array");
  const field = arrays?.[0];
  if (!word(field?.name) || arrays.length !== 1 || field.items?.type !== type) throw new Error("Invalid query response collection");
  return field;
}

function fields(root, binding) {
  const contract = readJson(path.join(root, binding.id, corpus.contract));
  const input = slot => contract.body?.members?.find(m => "body:" + m.name === binding.slots[slot]);
  const queries = input("queries");
  const fields = queries?.items?.members;
  const query = fields?.[0];
  if (contract.method !== "POST" || contract.effect !== "read" || contract.response?.variants?.length !== 1 ||
      queries?.type !== "array" || !queries.required || queries.items?.type !== "object" || fields?.length !== 1 ||
      !query?.required || !word(query.name) || query.type !== "string" || input("include_nulls")?.type !== "boolean") {
    throw new Error(binding.id + " incompatible query input");
  }
  const results = collection(contract.response.variants[0].members, "object");
  const children = results.items.members;
  const tables = collection(children, "object");
  const rows = collection(tables.items.members, "dynamic_scalar_record");
  const prefixes = new Set(children.filter(m => m.type === "string" && m.name.includes(".")).map(m => m.name.split(".")[0]));
  const [error] = prefixes;
  if (prefixes.size !== 1 || !word(error) || error === tables.name) throw new Error(binding.id + " invalid query error container");
  return { query: query.name, results: results.name, tables: tables.name, rows: rows.name, error };
}

export function checkQueries(root = repositoryRoot) {
  const text = readText(path.join(root, corpus.cliQueries));
  const policy = JSON.parse(text);
  if (text !== serializeJson(policy) || !exact(policy, ["shape", "include_nulls"]) || !exact(policy.shape, shapes) ||
      typeof policy.include_nulls !== "boolean") throw new Error("Invalid model query settings");
  for (const name of shapes) checkShape(name, policy.shape[name]);
  const binding = readOperations(root).execute_queries;
  if (!binding?.workspace || !binding.personal || !isDeepStrictEqual(fields(root, binding.workspace), fields(root, binding.personal))) {
    throw new Error("Incompatible workspace and personal query contracts");
  }
  return { shapeQueries: shapes.length };
}
