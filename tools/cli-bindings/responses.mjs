import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { findOperation } from "../update-operations/lib/spec/authoring.mjs";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { readOperations } from "./operations.mjs";

const { corpus, authoring, contract: rules } = loadConfig();
const annotation = rules.operationAnnotations.find(([, key]) => key === "workspace")?.[0];
const word = name => typeof name === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/u.test(name) && !["__proto__", "constructor", "prototype"].includes(name);
const exact = (obj, keys) => obj && typeof obj === "object" && !Array.isArray(obj) &&
  Object.keys(obj).length === keys.length && keys.every(key => Object.hasOwn(obj, key));

function field(members, name, uuid = false) {
  const found = members?.find(m => m.name === name);
  if (!word(name) || found?.type !== "string" || found.sensitivity || (uuid && found.format !== "uuid")) throw new Error("Invalid CLI response field " + name);
  return found;
}

function named({ list, members }) {
  const column = address => typeof address === "string" && address.startsWith(list.records + ".") && address.slice(list.records.length + 1);
  const id = list.key?.length === 1 && column(list.key[0]);
  const name = column(list.name);
  if (id === name) throw new Error("Invalid CLI response identity");
  field(members, id, true);
  field(members, name);
  return { id, name };
}

export function checkResponses(root = repositoryRoot) {
  const operations = readOperations(root);
  const index = readJson(path.join(root, corpus.index)).ids;
  const collections = new Set();
  function read(binding) {
    const id = binding?.id;
    const [plane, number] = id?.split("/") ?? [];
    const provider = corpus.planes.find(p => p.directory === plane);
    const entry = index[plane]?.[number];
    if (!provider || !entry || entry.retired) throw new Error("Invalid CLI response operation " + id);
    const contract = readJson(path.join(root, id, corpus.contract));
    const variants = contract.response.variants.filter(v => v.lifecycle?.kind !== "absent");
    if (contract.plane !== provider.name || contract.spotultra_id !== number || variants.length !== 1 ||
        variants[0].root?.type !== "object" || !Array.isArray(variants[0].members)) throw new Error("Invalid CLI response contract " + id);
    return { contract, entry, variant: variants[0], members: variants[0].members };
  }
  function records(binding) {
    const { contract, variant, members } = read(binding);
    const source = readJson(path.join(root, binding.id, corpus.valueSource));
    const list = source.lists?.[0];
    const name = /^response:([A-Za-z_][A-Za-z0-9_]*)\[\]$/u.exec(list?.records)?.[1];
    const rows = members.find(m => m.name === name && m.type === "array");
    if (source.plane !== contract.plane || source.spotultra_id !== contract.spotultra_id || source.lists?.length !== 1 ||
        !word(name) || rows?.items?.type !== "object" || !Array.isArray(rows.items.members) || rows.sensitivity ||
        [variant.pagination, variant.result_collection].some(section => section && section.collection_path !== name)) {
      throw new Error("Invalid CLI response collection " + binding.id);
    }
    collections.add(binding.id);
    return { list, members: rows.items.members };
  }

  const workspaces = records(operations.list_workspaces.workspace);
  const workspace = named(workspaces);
  const current = read(operations.read_workspace.workspace);
  const created = read(operations.create_workspace.workspace);
  const { contract, entry } = current;
  const spec = readJson(path.join(root, entry.path));
  const found = findOperation(spec, contract.plane, contract.spotultra_id, authoring.operationKeys);
  if (!annotation || !found || !isDeepStrictEqual(found.operation[annotation], contract.workspace) ||
      !exact(contract.workspace, ["personal"]) || !exact(contract.workspace.personal, ["member", "value"])) {
    throw new Error("Invalid CLI workspace classification source");
  }
  const { member, value } = contract.workspace.personal;
  const ref = field(current.members, member).enum_ref;
  if (!Number.isInteger(ref) || !word(value) || !readJson(path.join(root, corpus.enumDirectory, String(ref), corpus.enumFiles.definition)).values.includes(value)) {
    throw new Error("Invalid CLI workspace enum");
  }
  for (const { members } of [current, created, workspaces]) {
    field(members, workspace.id, true);
    field(members, workspace.name);
    if (field(members, member).enum_ref !== ref) throw new Error("Inconsistent CLI workspace type");
  }

  const capacities = records(operations.list_capacities.workspace);
  const capacity = named(capacities);
  const projection = readJson(path.join(root, corpus.cliResponses));
  if (!exact(projection, ["capacity"]) || !exact(projection.capacity, ["sku", "region", "state"])) throw new Error("Invalid CLI capacity projection");
  const names = new Set([capacity.id, capacity.name]);
  for (const source of Object.values(projection.capacity)) {
    if (names.has(source)) throw new Error("Duplicate CLI capacity projection");
    field(capacities.members, source);
    names.add(source);
  }

  const connection = named(records(operations.list_connections.workspace));
  field(records(operations.item_connections.workspace).members, connection.id, true);
  for (const row of [operations.data_sources, operations.refresh_history]) {
    records(row.workspace);
    records(row.personal);
  }
  records(operations.job_instances.workspace);
  return { responseCollections: collections.size, capacityAttributes: Object.keys(projection.capacity).length };
}
