import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { operationAnnotation } from "../update-operations/lib/contract/annotations.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { say } from "./config.mjs";
import { readOperations } from "./operations.mjs";

const { corpus, contract: rules } = loadConfig();
const annotation = operationAnnotation(rules, "shortcut");

export function checkShortcuts(root = repositoryRoot) {
  const { create_shortcut: create, read_shortcut: read } = readOperations(root);
  const { ids } = readJson(path.join(root, corpus.index));
  function target(binding, method) {
    const [plane, number] = binding.id.split("/");
    const entry = ids[plane]?.[number];
    if (!entry || entry.retired) throw new Error(say("shortcutOperationMissing", {}));
    const contract = readJson(path.join(root, binding.id, corpus.contract));
    const source = readJson(path.join(root, entry.path)).paths[contract.path]?.[method.toLowerCase()];
    if (!source || !annotation || source.operationId !== contract.operation ||
        contract.plane !== corpus.planes.find(p => p.directory === plane)?.name || contract.spotultra_id !== number ||
        contract.method !== method || !isDeepStrictEqual(contract.shortcut, source[annotation])) throw new Error(say("shortcutSourceMismatch", {}));
    return contract;
  }
  const write = target(create.workspace, "POST");
  const lookup = target(read.workspace, "GET");
  const policy = write.shortcut;
  const slots = create.workspace.slots;
  const linked = read.workspace.slots;
  const parameter = write.query_parameters?.members.find(m => "query:" + m.name === slots.conflict);
  const relative = [linked.path, linked.name].map(key => "/{" + key.slice("path:".length) + "}").join("");
  if (!policy || Object.keys(policy).length !== 2 || typeof policy.conflict_policy !== "string" ||
      !isDeepStrictEqual(policy.read, { plane: lookup.plane, spotultra_id: lookup.spotultra_id }) ||
      lookup.host !== write.host || write.plane !== lookup.plane || lookup.path !== write.path + relative ||
      slots.item !== linked.item || slots.workspace !== linked.workspace || ![linked.path, linked.name].every(key => key.startsWith("path:")) ||
      !write.body?.required_wrappers?.some(w => w.when === "always" && "body:" + w.path === slots.target) ||
      !Number.isInteger(parameter?.enum_ref) || parameter.type !== "string") throw new Error(say("shortcutBindingInvalid", {}));
  const definition = readJson(path.join(root, corpus.enumDirectory, String(parameter.enum_ref), corpus.enumFiles.definition));
  const source = readJson(path.join(root, create.workspace.id, corpus.valueSource));
  const input = source.members.find(m => m.member === "query_parameters:" + parameter.name);
  if (input?.source?.enum_ref !== parameter.enum_ref || !definition.closed ||
      !definition.values.includes(policy.conflict_policy)) throw new Error(say("shortcutPolicyInvalid", {}));
  return { shortcutOperations: 2 };
}
