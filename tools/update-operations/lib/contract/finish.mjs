import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { resolveEnum } from "../corpus/enums.mjs";
import { codeUnitCompare, orderKeys } from "../order.mjs";

function memberLists(contract, sections) {
  const lists = sections.map(([, section]) => section).filter((section) => contract[section]).map((section) => [section, contract[section].members]);
  if (contract.body?.members) lists.push(["body", contract.body.members]);
  for (const variant of contract.response?.variants ?? []) if (variant.members) lists.push([`response:${variant.status}`, variant.members]);
  return lists;
}

function visit(members, prefix, callback) {
  for (const member of members ?? []) {
    const name = `${prefix}${member.name}`;
    callback(member, name);
    if (member.items) {
      callback(member.items, `${name}[]`);
      visit(member.items.members, `${name}[].`, callback);
      if (member.items.items) callback(member.items.items, `${name}[][]`);
    }
    visit(member.members, `${name}.`, callback);
  }
}

function placeholders(contract, sections) {
  const found = new Map();
  for (const [label, members] of memberLists(contract, sections)) {
    visit(members, "", (node, name) => {
      if (node.enum) found.set(`${label}|${name}`, node.enum);
    });
  }
  return found;
}

export function definitionPairs(contract, generated, sections) {
  const upstream = placeholders(generated, sections);
  const pairs = [];
  for (const [label, members] of memberLists(contract, sections)) {
    visit(members, "", (node, name) => {
      const placeholder = upstream.get(`${label}|${name}`);
      if (node.enum_ref !== undefined && placeholder?.definition) pairs.push({ definition: placeholder.definition, id: node.enum_ref });
    });
  }
  return pairs;
}

export function resolveEnums(contract, generated, store, sections, where) {
  const actions = [];
  const upstream = placeholders(generated, sections);
  for (const [label, members] of memberLists(contract, sections)) {
    visit(members, "", (node, name) => {
      if (node.enum_ref !== undefined && !store.enums.has(node.enum_ref)) throw new Error(fill(diagnostics.missingEnum, { where, label, name, id: node.enum_ref }));
      const placeholder = node.enum ?? (node.enum_ref !== undefined ? upstream.get(`${label}|${name}`) : undefined);
      if (!placeholder) return;
      const outcome = resolveEnum(store, placeholder, name, node.enum_ref);
      delete node.enum;
      node.enum_ref = outcome.id;
      if (outcome.action !== store.config.outcomes.matched) actions.push({ member: name, ...outcome });
    });
  }
  return actions;
}

function orderMember(member, rules) {
  const ordered = orderKeys(member, rules.memberKeys);
  if (ordered.items) ordered.items = orderMember(ordered.items, rules);
  if (ordered.members) ordered.members = ordered.members.map((entry) => orderMember(entry, rules));
  return ordered;
}

export function orderContract(contract, rules) {
  const ordered = orderKeys(contract, rules.topKeys);
  for (const [, section] of rules.parameterSections) if (ordered[section]) ordered[section] = { members: ordered[section].members.map((member) => orderMember(member, rules)) };
  if (ordered.body) {
    ordered.body = orderKeys(ordered.body, rules.bodyKeys);
    if (ordered.body.members) ordered.body.members = ordered.body.members.map((member) => orderMember(member, rules));
    if (ordered.body.discriminators) ordered.body.discriminators = ordered.body.discriminators.map((entry) => orderKeys(entry, rules.discriminatorKeys));
  }
  ordered.response = {
    variants: ordered.response.variants.map((variant) => {
      const next = orderKeys(variant, rules.variantKeys);
      if (next.members) next.members = next.members.map((member) => orderMember(member, rules));
      if (next.nullable_containers) next.nullable_containers = [...next.nullable_containers].sort(codeUnitCompare);
      if (next.pagination) next.pagination = orderKeys(next.pagination, rules.paginationKeys);
      if (next.discriminators) next.discriminators = next.discriminators.map((entry) => orderKeys(entry, rules.discriminatorKeys));
      return next;
    }),
  };
  return ordered;
}
