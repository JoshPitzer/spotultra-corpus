import { loadConfig } from "../config.mjs";
import { fieldOf, isRecord } from "./json-values.mjs";

export function parentOf(path, keys) {
  const at = path.lastIndexOf(keys.separator);
  return at < 0 ? "" : path.slice(0, at);
}

export function contractMembers(keys) {
  const listOf = (value) => (Array.isArray(value) ? value : []);

  const membersOf = (node) => listOf(fieldOf(node, keys.members));

  const enumHolders = (node) => [node, fieldOf(node, keys.items)].filter(isRecord);

  const sectionMembers = (contract, section) => membersOf(fieldOf(contract, section));

  const memberName = (member) => fieldOf(member, keys.name);

  const memberType = (member) => fieldOf(member, keys.type);

  const isRequired = (member) => fieldOf(member, keys.required) === true;

  function containersOf(contract, section) {
    if (section === keys.response) return listOf(fieldOf(fieldOf(contract, keys.response), keys.variants));
    const container = fieldOf(contract, section);
    return isRecord(container) ? [container] : [];
  }

  function findMember(members, name) {
    const exact = members.find((member) => memberName(member) === name);
    if (exact !== undefined) return exact;
    for (let dot = name.indexOf(keys.separator); dot > 0; dot = name.indexOf(keys.separator, dot + keys.separator.length)) {
      const parent = members.find((member) => memberName(member) === name.slice(0, dot));
      const nested = parent === undefined ? undefined : findMember(membersOf(parent), name.slice(dot + keys.separator.length));
      if (nested !== undefined) return nested;
    }
    return undefined;
  }

  function resolveIn(container, path) {
    const [head, ...rest] = path.split(keys.element);
    const startsAtRoot = head === keys.root_marker || (head === "" && rest.length > 0);
    let node = startsAtRoot ? fieldOf(container, keys.root) : findMember(membersOf(container), head);
    for (const segment of rest) {
      const items = memberType(node) === keys.array ? fieldOf(node, keys.items) : undefined;
      if (items === undefined) return undefined;
      if (segment === "") node = items;
      else if (segment.startsWith(keys.separator)) node = findMember(membersOf(items), segment.slice(keys.separator.length));
      else return undefined;
    }
    return node;
  }

  function resolveMember(contract, address) {
    const separator = address.indexOf(keys.section_separator);
    if (separator < 0) return [];
    const section = address.slice(0, separator);
    const path = address.slice(separator + keys.section_separator.length);
    return containersOf(contract, section)
      .map((container) => resolveIn(container, path))
      .filter((node) => node !== undefined);
  }
  return { enumHolders, sectionMembers, memberName, memberType, isRequired, resolveMember };
}

export function resolveMember(contract, address) {
  return contractMembers(loadConfig().operation.contract_keys).resolveMember(contract, address);
}
