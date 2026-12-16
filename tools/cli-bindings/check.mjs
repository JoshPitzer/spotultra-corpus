import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readOperations } from "./operations.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { sourceRoutes } from "../shared/selectors.mjs";

const { corpus, authoring } = loadConfig();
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
  for (const slot of mapped) if (!inputs.has(slot)) throw new Error(id + " unknown or unavailable request slot " + slot);
  for (const [slot, required] of inputs) if (required && !mapped.has(slot)) throw new Error(id + " missing required request slot " + slot);
}

function checkIdentity(root, provider, id, number, contract, source) {
  const identity = readJson(path.join(root, id, corpus.identity));
  if (typeof source !== "string" || !source.startsWith(corpus.authoring + "/") || source.includes("\\") || path.posix.normalize(source) !== source) {
    throw new Error(id + " invalid CLI operation source");
  }
  const routes = sourceRoutes(readJson(path.join(root, source)), authoring.operationKeys);
  const route = routes.get(provider.name + "/" + number);
  if (contract.plane !== provider.name || contract.spotultra_id !== number ||
      identity.plane !== provider.name || identity.spotultra_id !== number || identity.operation !== contract.operation ||
      !route || route.method !== contract.method || route.path !== contract.path || contract.selector?.flag !== undefined) {
    throw new Error(id + " CLI operation identity mismatch");
  }
}

export function checkBindings(root = repositoryRoot) {
  const operations = readOperations(root);
  const { ids } = readJson(path.join(root, corpus.index));
  let bindings = 0;
  let personal = 0;
  let inputs = 0;
  for (const columns of Object.values(operations)) {
    for (const [column, { id, slots }] of Object.entries(columns)) {
      const [plane, number] = id.split("/");
      const provider = corpus.planes.find(p => p.directory === plane);
      if (!provider || !ids[plane]?.[number] || ids[plane][number].retired) throw new Error("Invalid CLI operation " + id);
      const contract = readJson(path.join(root, id, corpus.contract));
      checkIdentity(root, provider, id, number, contract, ids[plane][number].path);
      if (/\/admin(?:\/|$)/iu.test(contract.path)) throw new Error(id + " administrative route");
      checkSlots(id, slots, contract);
      bindings++;
      inputs += Object.keys(slots).length;
      if (column === "personal") personal++;
    }
  }
  return { roles: Object.keys(operations).length, bindings, personal, inputs };
}
