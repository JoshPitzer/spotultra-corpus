import { fill } from "../template.mjs";
import { splitCamel } from "../words.mjs";

function words(name) {
  return splitCamel(name.replace(/\[\]/g, "").replace(/\./g, " ")).toLowerCase().trim();
}

function thingOf(name, identityPattern) {
  return words(name.replace(new RegExp(identityPattern), "")) || words(name);
}

function instructionFor(member, flags, rules) {
  if (flags[member.name] !== undefined) return fill(rules.templates.routeFlag, { name: member.name, value: flags[member.name] });
  const identity = new RegExp(rules.identityPattern).test(member.name) || member.format === rules.swagger.uuidFormat;
  const thing = identity ? thingOf(member.name.split(".").pop(), rules.identityPattern) : words(member.name);
  const choices = member.required ? rules.instructionKeys.required : rules.instructionKeys.optional;
  const key = identity ? choices.identity : choices.value;
  return fill(rules.templates[key], { thing });
}

export function directoryMembers(contract, flags, rules) {
  const records = [];
  for (const [, section] of rules.parameterSections) {
    for (const member of contract[section]?.members ?? []) {
      if (member.fixed_value !== undefined) continue;
      records.push({ member: `${section}:${member.name}`, instruction: instructionFor(member, section === rules.flagSection ? flags : {}, rules) });
    }
  }
  const body = contract.body;
  if (body) {
    const derived = new Set((body.discriminators ?? []).filter((entry) => entry.ownership === rules.derivedOwnership).map((entry) => entry.path));
    if (!body.members && body.root.type !== "binary") records.push({ member: rules.rootBody.address, instruction: instructionFor({ name: rules.rootBody.description, required: body.required }, {}, rules) });
    for (const member of body.members ?? []) {
      if (derived.has(member.name)) continue;
      records.push({ member: `body:${member.name}`, instruction: instructionFor(member, {}, rules) });
    }
  }
  return records;
}

export function refreshDirectory(existing, contract, flags, rules) {
  const fresh = directoryMembers(contract, flags, rules);
  const known = new Map((existing ?? []).map((record) => [record.member, record]));
  return fresh.map((record) => known.get(record.member) ?? record);
}

export function directoryDocument({ plane, id, members, rules }) {
  return { ...rules.header, plane, spotultra_id: id, members };
}
