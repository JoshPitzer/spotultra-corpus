import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";

const { corpus } = loadConfig();
const record = value => value && typeof value === "object" && !Array.isArray(value);
const exact = (value, keys) => record(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const roleName = /^[a-z][a-z0-9_]*$/u;

function checkSlots(id, slots, contract) {
  const inputs = new Map();
  for (const [location, section] of Object.entries({
    path: contract.path_parameters, query: contract.query_parameters, header: contract.header_parameters, body: contract.body,
  })) {
    for (const member of section?.members ?? []) {
      if (member.fixed_value === undefined && !member.credential_input && member.sensitivity?.when !== "always") {
        inputs.set(location + ":" + member.name, member.required);
      }
    }
  }
  if (contract.body && contract.body.root.type !== "object") inputs.set("body:$root", contract.body.required);
  for (const wrapper of contract.body?.required_wrappers ?? []) {
    const prefix = "body:" + wrapper.path;
    if (wrapper.when === "always" && [...inputs.keys()].some(key => key.startsWith(prefix + "."))) inputs.set(prefix, false);
  }
  const mapped = new Set(Object.values(slots));
  if (mapped.size !== Object.keys(slots).length || Object.keys(slots).some(key => !roleName.test(key))) throw new Error(id + " invalid CLI input mapping");
  for (const slot of mapped) if (!inputs.has(slot)) throw new Error(id + " unknown or unavailable request slot " + slot);
  for (const [slot, required] of inputs) if (required && !mapped.has(slot)) throw new Error(id + " missing required request slot " + slot);
}

export function checkBindings(root = repositoryRoot, doc = readJson(path.join(root, corpus.cliBindings))) {
  if (!exact(doc, ["document", "operations"]) || doc.document !== "cli-operation-bindings" || !record(doc.operations) ||
      !Object.keys(doc.operations).length) throw new Error("Invalid CLI operation bindings document");
  const { ids } = readJson(path.join(root, corpus.index));
  const seen = new Set();
  let personal = 0;
  let inputs = 0;
  for (const [role, columns] of Object.entries(doc.operations)) {
    if (!roleName.test(role) || !(exact(columns, ["workspace"]) || exact(columns, ["workspace", "personal"]))) throw new Error("Invalid CLI role " + role);
    for (const [column, binding] of Object.entries(columns)) {
      if (!exact(binding, ["id", "name", "path", "slots"]) || !record(binding.slots) || typeof binding.id !== "string") throw new Error("Invalid CLI binding for " + role);
      const { id, slots } = binding;
      const [plane, number] = id.split("/");
      const provider = corpus.planes.find(p => p.directory === plane);
      if (!provider || !/^[a-z-]+\/[1-9][0-9]*$/u.test(id) || !ids[plane]?.[number] || ids[plane][number].retired || seen.has(id)) throw new Error("Invalid or duplicate CLI operation " + id);
      seen.add(id);
      const contract = readJson(path.join(root, id, corpus.contract));
      if (contract.plane !== provider.name || contract.spotultra_id !== number || contract.operation !== binding.name || contract.path !== binding.path) throw new Error(id + " CLI operation identity mismatch");
      if (/\/admin(?:\/|$)/iu.test(contract.path)) throw new Error(id + " administrative route");
      checkSlots(id, slots, contract);
      inputs += Object.keys(slots).length;
      if (column === "personal") {
        personal++;
        if (!Object.hasOwn(columns.workspace.slots, "workspace") || !exact(slots, Object.keys(columns.workspace.slots).filter(key => key !== "workspace"))) throw new Error(role + " incompatible personal variant");
      }
    }
  }
  return { roles: Object.keys(doc.operations).length, bindings: seen.size, personal, inputs };
}
