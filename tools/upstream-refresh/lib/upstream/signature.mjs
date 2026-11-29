import { parameterSignature } from "./parameter.mjs";
import { documentSyntax } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";
import { subtypesOf } from "./subtypes.mjs";

function marked(name, required) {
  return required ? `${name}!` : name;
}

function collectMembers(node, file, resolver, seen) {
  if (!node || seen.has(node)) return { properties: {}, required: new Set(), type: undefined };
  seen.add(node);
  const result = { properties: { ...(node.properties ?? {}) }, required: new Set(node.required ?? []), type: node.type };
  for (const part of node.allOf ?? []) {
    const inner = resolver.resolve(part, file);
    const members = collectMembers(inner.node, inner.file, resolver, seen);
    Object.assign(result.properties, members.properties);
    for (const name of members.required) result.required.add(name);
    result.type ??= members.type;
  }
  return result;
}

function memberList(node, file, resolver) {
  const { properties, required, type } = collectMembers(node, file, resolver, new Set());
  const names = Object.keys(properties);
  if (!names.length) return type && type !== documentSyntax.object ? [documentSyntax.root + type] : [];
  return names.map((name) => marked(name, required.has(name))).sort(byCodeUnit);
}

function schemaMembers(schema, file, resolver) {
  if (!schema) return [];
  const { node, file: at } = resolver.resolve(schema, file);
  return memberList(node, at, resolver);
}

function subtypeMembers(schema, file, resolver, rules) {
  if (!schema) return [];
  const { node, file: at } = resolver.resolve(schema, file);
  if (!node?.discriminator) return [];
  const base = new Set(memberList(node, at, resolver));
  return subtypesOf(node, [at, file], resolver, rules)
    .flatMap((subtype) => memberList(subtype.node, subtype.file, resolver).filter((member) => !base.has(member)).map((member) => `${subtype.value}.${member}`))
    .sort(byCodeUnit);
}

function mergedParameters(entry, resolver) {
  const merged = new Map();
  for (const raw of [...entry.sharedParameters, ...(entry.operation.parameters ?? [])]) {
    const resolved = resolver.tryResolve(raw, entry.file);
    if (resolved) merged.set(`${resolved.node.in}:${resolved.node.name}`, resolved.node);
  }
  return [...merged.values()];
}

export function swaggerSignature(entry, resolver, rules) {
  const parameters = [];
  const body = [];
  const bodySubtypes = [];
  for (const parameter of mergedParameters(entry, resolver)) {
    if (parameter.in === documentSyntax.body) {
      body.push(...schemaMembers(parameter.schema, entry.file, resolver));
      bodySubtypes.push(...subtypeMembers(parameter.schema, entry.file, resolver, rules));
    } else if (parameter.in === documentSyntax.form) body.push(marked(parameter.name, parameter.required));
    else parameters.push(parameterSignature(parameter.in, parameter.name, parameter.required));
  }
  const statusPattern = new RegExp(documentSyntax.swaggerStatus);
  const responses = {};
  const responseSubtypes = {};
  for (const [status, raw] of Object.entries(entry.operation.responses ?? {})) {
    if (!statusPattern.test(status)) continue;
    const { node, file } = resolver.resolve(raw, entry.file);
    responses[status] = schemaMembers(node.schema, file, resolver);
    const subtypes = subtypeMembers(node.schema, file, resolver, rules);
    if (subtypes.length) responseSubtypes[status] = subtypes;
  }
  return {
    parameters: parameters.sort(byCodeUnit),
    body: [...new Set(body)].sort(byCodeUnit),
    responses,
    longRunning: rules.longRunning.some((key) => Boolean(entry.operation[key])),
    subtypes: { body: [...new Set(bodySubtypes)].sort(byCodeUnit), responses: responseSubtypes },
  };
}
