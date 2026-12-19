import { codeUnitCompare } from "../order.mjs";
import { deref, schemaType } from "../spec/schema.mjs";
import { objectConstraints, parameterMember, topMembers } from "./members.mjs";

function rootOf(context, schema) {
  const resolved = deref(context.definitions, schema);
  if (resolved.type === context.rules.swagger.fileType || resolved.format === context.rules.swagger.binaryFormat) return { type: "binary" };
  const type = schemaType(context.definitions, schema) ?? context.rules.defaultTypes.root;
  return type === "array" ? { type, items: { type: schemaType(context.definitions, resolved.items) ?? context.rules.defaultTypes.item } } : { type };
}

function placeholders(path) {
  return [...path.matchAll(/\{([^}]+)\}/g)].map((match) => match[1]);
}

function parameterSections(context, operation, path) {
  const sections = {};
  const parameters = operation.parameters ?? [];
  for (const [location, key] of context.rules.parameterSections) {
    let selected = parameters.filter((parameter) => parameter.in === location && !(location === "header" && context.rules.droppedRequestHeaders.includes(parameter.name)));
    if (location === "path") {
      const order = placeholders(path);
      selected = [...selected].sort((left, right) => order.indexOf(left.name) - order.indexOf(right.name));
    }
    if (selected.length) sections[key] = { members: selected.map((parameter) => parameterMember(context, parameter)) };
  }
  return sections;
}

function discriminatorEntry({ path, scope, branches }, ownership) {
  return scope ? { path, ownership, scope, branches } : { path, ownership, branches };
}

function bodyOf(context, operation) {
  const parameter = (operation.parameters ?? []).find((candidate) => candidate.in === "body");
  if (!parameter) return null;
  const body = { required: parameter.required === true, root: rootOf(context, parameter.schema), additional_properties_allowed: false };
  const { plainText } = context.rules;
  const consumes = operation.consumes ?? [];
  if (body.root.type === "string" && consumes.length && consumes.every((type) => type === plainText.mediaType)) {
    body.wire_format = plainText.wireFormat;
    body.media_type = plainText.mediaType;
  }
  if (body.root.type === "object") {
    Object.assign(body.root, objectConstraints(context, parameter.schema));
    const { members, discriminators, wrappers } = topMembers(context, parameter.schema, "request");
    body.members = members;
    if (discriminators.length) body.discriminators = discriminators.map((entry) => discriminatorEntry(entry, context.rules.vocabulary.requestOwnership));
    if (wrappers.length) body.required_wrappers = wrappers;
  }
  for (const [annotation, key] of context.rules.bodyAnnotations) {
    if (operation[annotation] !== undefined) body[key] = operation[annotation];
  }
  return body;
}

function successStatuses(operation) {
  return Object.keys(operation.responses ?? {})
    .filter((status) => /^2\d\d$/.test(status))
    .map(Number)
    .sort((left, right) => left - right);
}

function lifecycleOf(context, operation, status, statuses) {
  const words = context.rules.vocabulary;
  const tracked = operation[context.rules.trackingAnnotation]?.[String(status)];
  if (tracked !== undefined) return structuredClone(tracked);
  if (status !== words.acceptedStatus) return { kind: words.terminal };
  if (context.rules.swagger.longRunning.some((flag) => operation[flag] === true)) {
    const result = statuses.find((candidate) => candidate !== words.acceptedStatus && operation.responses[String(candidate)].schema);
    return { kind: words.longRunning, ...(result ? { result_status: result } : {}) };
  }
  return { kind: words.untrackable };
}

function paginationOf(context, operation, members) {
  const authored = operation[context.rules.paginationAnnotation];
  if (authored !== undefined) return structuredClone(authored);
  const pageable = operation[context.rules.swagger.pageable];
  if (!pageable) return null;
  const pagination = { collection_path: pageable[context.rules.swagger.itemName] ?? context.rules.defaultCollection };
  const names = new Set(members.map((member) => member.name));
  if (pageable[context.rules.swagger.nextLinkName] && names.has(pageable[context.rules.swagger.nextLinkName])) pagination.continuation_uri_path = pageable[context.rules.swagger.nextLinkName];
  if (names.has(context.rules.continuation.token)) pagination.continuation_token_path = context.rules.continuation.token;
  const query = (operation.parameters ?? []).find((parameter) => parameter.in === "query" && parameter.name === context.rules.continuation.token);
  if (query) pagination.token_query_parameter = query.name;
  return pagination;
}

function headersOf(context, response) {
  const members = Object.entries(response.headers ?? {})
    .map(([name, header]) => {
      const member = { name: name.toLowerCase(), type: header.type ?? context.rules.defaultTypes.header, always_present: false };
      if (name.endsWith("*") && member.type === "object" && header.additionalProperties?.type === "string") {
        member.additional_properties_type = header.additionalProperties.type;
      }
      if (header.format && context.rules.formats.includes(header.format)) member.format = header.format;
      return Object.fromEntries(context.rules.headerMemberKeys.filter((key) => member[key] !== undefined).map((key) => [key, member[key]]));
    })
    .sort((left, right) => codeUnitCompare(left.name, right.name));
  return members.length ? { members } : null;
}

function variantOf(context, operation, status, statuses) {
  const response = operation.responses[String(status)];
  const variant = { status, lifecycle: lifecycleOf(context, operation, status, statuses) };
  const kept = context.rules.responseHeaderPlanes.includes(context.plane) || context.rules.responseHeaderLifecycles.includes(variant.lifecycle.kind);
  const headers = kept ? headersOf(context, response) : null;
  if (headers) variant.headers = headers;
  if (!response.schema || !context.rules.memberLifecycles.includes(variant.lifecycle.kind)) return variant;
  variant.root = rootOf(context, response.schema);
  for (const [annotation, key] of context.rules.responseAnnotations) {
    if (response[annotation] !== undefined) variant[key] = response[annotation];
  }
  // A binary read that delivers the artifact on this request has no later result to poll.
  const words = context.rules.vocabulary;
  if (context.effect === words.readEffect && variant.root.type === "binary" && variant.private_artifact_output &&
      variant.lifecycle.kind === words.untrackable && !operation[context.rules.trackingAnnotation]?.[String(status)]) {
    variant.lifecycle = { kind: words.terminal };
  }
  if (variant.root.type !== "object") return variant;
  const xml = context.rules.xml;
  const produced = operation.produces ?? [];
  if (produced.includes(xml.mediaType) && !produced.some((type) => type !== xml.mediaType)) Object.assign(variant, { wire_format: xml.wireFormat, media_type: xml.mediaType });
  const { members, discriminators, containers } = topMembers(context, response.schema, "response");
  variant.members = members;
  if (containers.length) variant.nullable_containers = containers;
  if (discriminators.length) variant.discriminators = discriminators.map((entry) => discriminatorEntry(entry, context.rules.vocabulary.responseOwnership));
  const pagination = paginationOf(context, operation, members);
  if (pagination) variant.pagination = pagination;
  return variant;
}

function withoutPagingInputs(contract) {
  const tokens = new Set(contract.response.variants.map((variant) => variant.pagination?.token_query_parameter).filter(Boolean));
  const query = contract.query_parameters;
  if (!query || !tokens.size) return contract;
  const members = query.members.filter((member) => !tokens.has(member.name));
  const { query_parameters: dropped, ...rest } = contract;
  if (!members.length) return rest;
  return { ...contract, query_parameters: { members } };
}

export function generateContract({ definitions, operation, method, plane, id, executionIdentity, rules }) {
  const context = { definitions, rules, plane };
  const keys = rules.operationKeys;
  const fullPath = operation[keys.fullPath].split("?")[0];
  const contract = {
    document: rules.header.document,
    plane,
    spotultra_id: id,
    operation: operation.operationId,
    method: method.toUpperCase(),
    path: fullPath,
    host: operation[keys.host],
    execution_identity: executionIdentity,
  };
  for (const [annotation, key] of rules.operationAnnotations) {
    if (operation[annotation] !== undefined) contract[key] = operation[annotation];
  }
  Object.assign(contract, parameterSections(context, operation, fullPath));
  if (contract.transport?.metadata_header !== undefined) {
    const header = contract.header_parameters?.members.find(member => member.name === contract.transport.metadata_header);
    if (!header || header.type !== "string") throw new Error("Metadata must name a string header in the source operation");
    header.type = "object";
  }
  const body = bodyOf(context, operation);
  if (body) contract.body = body;
  context.effect = contract.effect;
  const statuses = successStatuses(operation);
  contract.response = { variants: statuses.map((status) => variantOf(context, operation, status, statuses)) };
  if (contract.transport) {
    const xml = { wire_format: rules.xml.wireFormat, media_type: rules.xml.mediaType };
    if (contract.transport.xml_root && body?.root.type === "object") Object.assign(body, xml);
    if (body?.inline_binary && body.root.type === "binary") body.root.format = rules.swagger.binaryFormat;
    for (const variant of contract.response.variants) {
      if (contract.transport.response_xml_root && variant.root?.type === "object") Object.assign(variant, xml);
    }
  }
  return withoutPagingInputs(contract);
}
