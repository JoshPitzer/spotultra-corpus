import { ARRAY, CONFIG, DOT, LIFECYCLE, RESPONSE, SECTIONS, SUCCESS_STATUS } from "./settings.mjs";

const adminPath = new RegExp(CONFIG.operations.admin_pattern, "i");
const odataSegment = new RegExp(CONFIG.operations.odata_segment_pattern);
const odataKey = new RegExp(CONFIG.operations.odata_key_pattern);

export function segmentsOf(template) {
  const out = [];
  for (const raw of template.replace(/^\//, "").split("/")) {
    const odata = odataSegment.exec(raw);
    if (odata) {
      out.push(odata[1]);
      const key = odataKey.exec(odata[2]);
      if (key) out.push(`{${key[1]}}`);
      continue;
    }
    out.push(raw);
  }
  return out;
}

export const isParameter = (segment) => /^\{[^}]+\}$/.test(segment);
export const parameterName = (segment) => segment.slice(1, -1);
export const collectionKey = (host, segments) =>
  `${host}|/${segments.map((s) => (isParameter(s) ? "{}" : s.toLowerCase())).join("/")}`;
export const isAdminPath = (template) => adminPath.test(template);

export function successVariants(contract) {
  return (contract.response?.variants ?? []).filter((v) => SUCCESS_STATUS.test(v.status));
}

export function declaredReads(variant) {
  const lifecycle = variant.lifecycle ?? {};
  if (lifecycle.kind !== LIFECYCLE.kind) return [];
  return lifecycle.read ? [lifecycle.read] : lifecycle.reads ?? [];
}

export function recordsAt(contract, arrayName) {
  for (const variant of successVariants(contract)) {
    if (arrayName === ARRAY) {
      if (variant.root?.type === "array" && variant.root.items?.members) {
        return { records: `${RESPONSE}${ARRAY}`, prefix: `${RESPONSE}${ARRAY}${DOT}`, members: variant.root.items.members };
      }
      continue;
    }
    const member = (variant.members ?? []).find((m) => m.name === arrayName);
    if (member?.type === "array" && member.items?.members) {
      return { records: `${RESPONSE}${arrayName}${ARRAY}`, prefix: `${RESPONSE}${arrayName}${ARRAY}${DOT}`, members: member.items.members };
    }
  }
  return undefined;
}

export function recordsOf(contract) {
  for (const variant of successVariants(contract)) {
    if (variant.root?.type === "array" && variant.root.items?.members) return recordsAt(contract, ARRAY);
    const declared = variant.pagination?.collection_path ?? variant.result_collection?.collection_path;
    if (declared) return recordsAt(contract, declared);
    const arrays = (variant.members ?? []).filter(
      (m) => m.type === "array" && m.items?.members && !m.name.includes(DOT),
    );
    if (arrays.length === 1) return recordsAt(contract, arrays[0].name);
  }
  return undefined;
}

const diagnosticName = new RegExp(CONFIG.collections.diagnostic.pattern, CONFIG.collections.diagnostic.flags);

export function collectionsOf(contract) {
  const out = new Map();
  for (const variant of successVariants(contract)) {
    const found = [];
    if (variant.root?.type === "array") found.push(ARRAY);
    const members = variant.members ?? [];
    const arrays = members.filter((m) => m.type === "array" && m.items?.type === "object").map((m) => m.name);
    const declared = [variant.pagination?.collection_path, variant.result_collection?.collection_path];
    const paging = [variant.pagination?.continuation_token_path, variant.pagination?.continuation_uri_path];
    const envelope = (name) => paging.includes(name) || CONFIG.collections.envelope_members.includes(name) ||
      CONFIG.collections.envelope_prefixes.some((prefix) => name.startsWith(prefix)) || diagnosticName.test(name);
    const wrapper = !members.some((m) => m.name === CONFIG.identity.canonical_member) && members.every((m) => arrays.includes(m.name) || envelope(m.name));
    found.push(...arrays.filter((name) => !diagnosticName.test(name) && (declared.includes(name) || wrapper)));
    for (const name of found) {
      const records = recordsAt(contract, name);
      if (records) out.set(records.records, records);
    }
  }
  return [...out.values()];
}

export function recordsFromPath(contract, recordsPath) {
  if (typeof recordsPath !== "string" || !recordsPath.startsWith(RESPONSE) || !recordsPath.endsWith(ARRAY)) return undefined;
  const arrayName = recordsPath.slice(RESPONSE.length, -ARRAY.length);
  return recordsAt(contract, arrayName || ARRAY);
}

export function leafPaths(members, prefix = "") {
  const out = [];
  for (const m of members ?? []) {
    const name = `${prefix}${m.name}`;
    out.push({ name, member: m });
    if (m.members) out.push(...leafPaths(m.members, `${name}${DOT}`));
    const elements = arrayMembers(m, name, 1);
    if (elements) out.push(...leafPaths(elements.members, elements.prefix));
  }
  return out;
}

const isValueArray = (m) => m.type === "array" && m.items !== undefined && m.items.members === undefined && !CONFIG.container_types.includes(m.items.type);

export function conditionPaths(members) {
  return leafPaths(members).flatMap((entry) =>
    isValueArray(entry.member) ? [entry, { name: `${entry.name}${ARRAY}`, member: { ...entry.member.items, ...(entry.member.sensitivity ? { sensitivity: entry.member.sensitivity } : {}), ...(entry.member.name_semantics ? { name_semantics: entry.member.name_semantics } : {}) } }] : [entry]);
}

export const recordMember = (records, name) => leafPaths(records.members).find((entry) => entry.name === name)?.member;

export const memberAt = (records, member) => records && member?.startsWith(records.prefix) && recordMember(records, member.slice(records.prefix.length));

export const queryInputName = (name) =>
  name.split(DOT).map((part, index) => (index === 0 ? part : part[0].toUpperCase() + part.slice(1))).join("");

export function addressParts(member) {
  const [section, name] = member.split(/:(.*)/s);
  return { section, name };
}

export const leafOf = (name) => name.split(DOT).pop().replaceAll(ARRAY, "");

export function enumerableItemMembers(item, depth) {
  return depth <= CONFIG.traversal.item_member_depth && item?.type === "object";
}

function arrayMembers(array, name, depth) {
  let container = array;
  let address = name;
  while (container?.type === "array" && container.items && depth <= CONFIG.traversal.item_member_depth) {
    if (enumerableItemMembers(container.items, depth) && Array.isArray(container.items.members)) {
      return { members: container.items.members, prefix: address + ARRAY + DOT, array: { name: address, descriptor: container } };
    }
    container = container.items;
    address += ARRAY;
    depth += 1;
  }
  return undefined;
}

export function inputsOf(contract) {
  const inputs = [];
  const visit = (section, members, prefix, ancestorsRequired, array) => {
    for (const m of members ?? []) {
      const name = `${prefix}${m.name}`;
      const required = ancestorsRequired && m.required === true;
      if (m.type === "object" && m.members) {
        visit(section, m.members, `${name}${DOT}`, required, array);
        continue;
      }
      const elements = arrayMembers(m, name, 1);
      if (elements) {
        visit(section, elements.members, elements.prefix, required, elements.array);
        continue;
      }
      inputs.push({ member: `${section}:${name}`, section, name, leaf: leafOf(name), descriptor: m, required, array });
    }
  };
  for (const section of SECTIONS) {
    const block = contract[section];
    if (!block) continue;
    if (section === "body" && block.root && block.root.type !== "object") {
      const elements = arrayMembers(block.root, CONFIG.addresses.root_member, 2);
      if (elements) {
        visit(section, elements.members, elements.prefix, block.required === true, elements.array);
        continue;
      }
      inputs.push({
        member: `body:${CONFIG.addresses.root_member}`,
        section,
        name: CONFIG.addresses.root_member,
        leaf: CONFIG.addresses.root_member,
        descriptor: block.root,
        required: block.required === true,
      });
      continue;
    }
    visit(section, block.members, "", section === "body" ? block.required === true : true);
  }
  return inputs;
}
