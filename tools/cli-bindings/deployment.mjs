import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson, readText } from "../update-operations/lib/files.mjs";
import { readOperations } from "./operations.mjs";

const { corpus } = loadConfig();
const exact = (obj, keys) => obj && typeof obj === "object" && !Array.isArray(obj) &&
  Object.keys(obj).length === keys.length && keys.every(key => Object.hasOwn(obj, key));
const field = (members, name) => members?.find(member => member.name === name);
const invalid = context => { throw new Error("Invalid deployment " + context); };

function exchangeFields(root) {
  const cli = path.join(root, "cli");
  const kinds = readText(path.join(cli, "exchange/kinds.yaml"));
  const layout = readText(path.join(cli, "exchange/layout.yaml"));
  const part = /^definition_part:\n((?:  [a-z_]+: \w+\n)+)/mu.exec(layout)?.[1];
  const url = /^  report_url: (?:&\w+ )?(\w+)$/mu.exec(layout)?.[1];
  const reportId = /^  report_id: (?:&\w+ )?(\w+)$/mu.exec(layout)?.[1];
  const format = /^format: (\w+)$/mu.exec(readText(path.join(cli, "profiling-kit/notebook.yaml")))?.[1];
  const pairs = text => Object.fromEntries([...text.matchAll(/^ *(\w+): (\w+)$/gmu)].map(([, key, value]) => [key, value]));
  const fields = pairs(part ?? "");
  if (!exact(fields, ["path", "payload", "payload_type", "inline"]) || !url || !reportId || !format) invalid("exchange");
  return { kinds: pairs(kinds), fields, url, reportId, format };
}

export function checkDeployment(root = repositoryRoot, policy = readJson(path.join(root, corpus.cliDeployment))) {
  const { kinds, fields, url, reportId, format } = exchangeFields(root);
  const operations = readOperations(root);
  const read = id => readJson(path.join(root, id, corpus.contract));
  const values = ref => Number.isInteger(ref) ? readJson(path.join(root, corpus.enumDirectory, String(ref), corpus.enumFiles.definition)).values : [];
  const supported = ["semantic_model", "report", "profiling_lakehouse", "profiling_notebook", "profiling_pipeline"];
  if (!exact(policy, ["kinds", "item_id", "item_type", "failure_message"]) || policy.item_id !== reportId || !exact(policy.kinds, supported) ||
      new Set(supported.map(key => kinds[key])).size !== supported.length) invalid("settings");
  const index = readJson(path.join(root, corpus.index)).ids.fabric;
  const seen = new Set();
  for (const [key, mapping] of Object.entries(policy.kinds)) {
    const type = kinds[key];
    const parts = key !== "profiling_lakehouse";
    if (!type || !exact(mapping, parts ? ["create", "update"] : ["create"])) invalid("roles for " + key);
    const bound = (role, expected) => {
      const columns = operations[role];
      if (!columns || columns.personal || !columns.workspace || seen.has(role)) invalid("binding " + role);
      seen.add(role);
      const { id, slots } = columns.workspace;
      const contract = read(id);
      if (contract.operation !== expected || contract.method !== "POST" || contract.plane !== "Fabric" ||
          Boolean(slots.parts) !== parts || Boolean(slots.format) !== (key === "profiling_notebook")) invalid("operation " + role);
      const input = slot => contract.body?.members?.find(member => "body:" + member.name === slot);
      if (slots.format) {
        const formatField = input(slots.format);
        const spec = readJson(path.join(root, index[contract.spotultra_id].path));
        const evidence = spec.definitions["notebook.NotebookDefinition"]?.properties.format?.description;
        if (formatField?.type !== "string" || (formatField.enum_ref && !values(formatField.enum_ref).includes(format)) ||
            !evidence?.includes("`" + format + "`")) invalid("format " + role);
      }
      if (parts) {
        const part = input(slots.parts);
        const members = part?.items?.members;
        if (part?.type !== "array" || part.items?.type !== "object" ||
            ![fields.path, fields.payload, fields.payload_type].every(name => field(members, name)?.type === "string") ||
            !values(field(members, fields.payload_type).enum_ref).includes(fields.inline)) invalid("parts " + role);
      }
      return contract;
    };
    const create = bound(mapping.create, "Items_Create" + type);
    const created = create.response.variants.filter(v => v.lifecycle.kind === "terminal");
    if (!created.length || !created.every(v => field(v.members, policy.item_id)?.format === "uuid" &&
        values(field(v.members, policy.item_type)?.enum_ref).includes(type))) invalid("result " + type);
    if (parts) {
      const update = bound(mapping.update, "Items_Update" + type + "Definition");
      if (update.host !== create.host || !update.path.startsWith(create.path + "/")) invalid("update " + type);
    }
  }
  for (const { id } of Object.values(operations.read_report)) {
    if (!read(id).response.variants.some(v => field(v.members, url)?.type === "string" && field(v.members, reportId)?.format === "uuid")) invalid("report URL " + id);
  }
  const states = Object.entries(index).filter(([, entry]) => !entry.retired).map(([id]) => read("fabric/" + id))
    .filter(contract => contract.lifecycle_tracking?.role === "status");
  if (states.length !== 1 || !states[0].response.variants.every(v => field(v.members, policy.failure_message)?.type === "string")) invalid("failure message");
  return { deployTypes: supported.length, deployOperations: seen.size };
}
