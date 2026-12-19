import { createHash } from "node:crypto";
import rulings from "../rulings/permission-rulings.json" with { type: "json" };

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

export function permissionFor(key, operation, contract, rules = rulings) {
  try {
    const permission = deriveScopes(operation, contract, rules[key]);
    validateScopes(permission, contract);
    if (rules[key] && permission.kind !== "required") throw new Error("Unused permission ruling");
    return permission;
  } catch (error) {
    throw new Error(key + " " + error.message);
  }
}
