import { createHash } from "node:crypto";
import path from "node:path";
import { loadConfig } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { findOperation } from "../update-operations/lib/spec/authoring.mjs";

export function scopeSection(description = "") {
  const sections = description.split(/^[ \t]*#{1,6}[ \t]+/mu).slice(1);
  const matches = sections.filter(section => /^Required (?:Delegated )?Scopes?[ \t]*:?[ \t]*(?:\r?\n|$)/iu.test(section));
  if (matches.length > 1) throw new Error("Several required scope sections need review");
  return (matches[0] ?? "").split("\n").slice(1).join(" ").replace(/<br\s*\/?>/giu, " ").replace(/\s+/gu, " ").trim();
}

export const fingerprint = section => createHash("sha256").update(section).digest("hex");
const scope = /^(?:[A-Za-z][A-Za-z0-9]*|\{itemType\})(?:\.[A-Za-z][A-Za-z0-9]*)+$/u;
const group = text => ({ any_of: text.split(" or ") });
const required = all_of => ({ kind: "required", all_of });

function itemScopes(section, contract) {
  const text = section.split(/ for more information about scopes/iu)[0];
  const match = text.match(/^(.+?) - Generic scope: (.+?)\.? - Specific scope: (.+?)(?: \(for example|, for example)/u);
  if (!match) throw new Error("Unrecognized item scope declaration");
  const [, intro, generic, specific] = match;
  const alternatives = group(generic + " or " + specific.replaceAll("*itemType*", "{itemType}"));
  if (contract.body?.members.some(m => m.name === "type" && m.type === "string")) alternatives.item_type_from = "body:type";
  if (intro === "ItemMetadata.ReadWrite.All or these scope types:") alternatives.any_of.unshift("ItemMetadata.ReadWrite.All");
  else if (intro === "ExternalDataShare.Accept.All and for the specified item, one of the 2 types of scopes:") return required([group("ExternalDataShare.Accept.All"), alternatives]);
  else if (!/^For item APIs,? use (?:these|one of the following) scope types:$/u.test(intro) && intro !== "Item APIs can have one of these scopes in their token:") throw new Error("Unrecognized item scope combination");
  return required([alternatives]);
}

export function deriveScopes(operation, contract, ruling) {
  if (contract.execution_identity === "application_only") return { kind: "application_only" };
  const section = scopeSection(operation.description);
  if (ruling) {
    if (!ruling.reason?.trim() || fingerprint(section) !== ruling.section_sha256) throw new Error("Review the scope ruling against the changed source");
    return required(ruling.all_of);
  }
  if (!section && operation.description?.includes("This API call doesn't require any scopes.")) return { kind: "none" };
  if (!section || section.startsWith("Unresolved.")) return { kind: "unspecified" };
  if (section === "Same as the scopes required for the API that initiated the operation.") return { kind: "inherited" };
  if (section.includes("*itemType*")) return itemScopes(section, contract);
  if (section.startsWith("All of the following: - ") || section.startsWith("All of the below scopes are required: - ")) {
    return required(section.split(" - ").slice(1).map(group));
  }
  const text = section.split(/ (?:Relevant only when authenticating via a standard delegated admin access token\.|Set the .beta. query parameter|\*\*When calling this API|[Ff]or more information about scopes)/u)[0]
    .replace(/^(?:For dataflows APIs use these scope types: )?- Specific scope: /u, "").replace(/\.$/u, "");
  const either = text.match(/^(\S+) or both (\S+) and (\S+)$/u);
  if (either) return required([group(either[1] + " or " + either[2]), group(either[1] + " or " + either[3])]);
  const common = text.match(/^(\S+) and (\S+) or (\S+) and (\S+)$/u);
  if (common && common[2] === common[4]) return required([group(common[1] + " or " + common[3]), group(common[2])]);
  if (text.includes(" and ") && text.includes(" or ") && !/^\([^()]+\)(?: and \([^()]+\))+$/u.test(text)) throw new Error("Ambiguous scope combination");
  return required(text.split(" and ").map(part => group(part.replace(/^\((.*)\)$/u, "$1"))));
}

function inputMember(contract, input) {
  if (typeof input !== "string" || !input.startsWith("body:")) return undefined;
  const [field, nested] = input.slice(5).split("[].");
  const member = contract.body?.members?.find(m => m.name === field);
  return nested ? member?.items?.members?.find(m => m.name === nested) : member;
}

export function validateScopes(entry, contract) {
  if (entry.kind !== "required") return;
  if (!Array.isArray(entry.all_of) || !entry.all_of.length) throw new Error("Missing scope groups");
  for (const { any_of, when, item_type_from, ...extra } of entry.all_of) {
    if (Object.keys(extra).length || !Array.isArray(any_of) || !any_of.length ||
        any_of.some(s => typeof s !== "string" || !scope.test(s)) ||
        new Set(any_of.map(s => s.toLowerCase())).size !== any_of.length) throw new Error("Invalid scope alternatives " + JSON.stringify(any_of));
    if (item_type_from !== undefined && (inputMember(contract, item_type_from)?.type !== "string" || !any_of.some(s => s.startsWith("{itemType}.")))) throw new Error("Invalid item type source");
    if (when === undefined) continue;
    if (typeof when?.context === "string" && when.context.trim() && Object.keys(when).length === 1) continue;
    const field = inputMember(contract, when?.input);
    if (!field || Object.keys(when).length !== 2 || !(when.present === true || (when.nonempty === true && field.type === "array") ||
        (typeof when.equals === "string" && field.type === "string"))) throw new Error("Invalid scope condition " + JSON.stringify(when));
  }
}

export function generate(root, rulings) {
  const { corpus, authoring } = loadConfig();
  const index = readJson(path.join(root, corpus.index));
  const operations = {};
  const specs = new Map();
  const used = new Set();
  for (const [plane, entries] of Object.entries(index.ids)) {
    for (const [id, entry] of Object.entries(entries)) {
      if (entry.retired) continue;
      const key = plane + "/" + id;
      const contract = readJson(path.join(root, key, corpus.contract));
      if (!specs.has(entry.path)) specs.set(entry.path, readJson(path.join(root, entry.path)));
      const found = findOperation(specs.get(entry.path), contract.plane, id, authoring.operationKeys);
      if (!found || found.operation.operationId !== contract.operation || found.method.toUpperCase() !== contract.method) throw new Error(key + " source operation mismatch");
      try {
        const permission = deriveScopes(found.operation, contract, rulings[key]);
        validateScopes(permission, contract);
        operations[key] = permission;
        if (rulings[key] && permission.kind === "required") used.add(key);
      } catch (error) { throw new Error(key + " " + error.message); }
    }
  }
  for (const key of Object.keys(rulings)) if (!used.has(key)) throw new Error("Unused permission ruling " + key);
  return { document: "operation-permissions", operations };
}
