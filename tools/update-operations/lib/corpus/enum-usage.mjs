function planeRank(planeId, planes) {
  const [plane, id] = planeId.split("/");
  return [planes.indexOf(plane), Number(id)];
}

export function setUsage(store, planeId, usages, planes) {
  const byEnum = new Map();
  for (const usage of usages) byEnum.set(usage.id, [...(byEnum.get(usage.id) ?? []), { plane_id: planeId, member: usage.member }]);
  for (const [id, entry] of store.enums) {
    const current = entry.mapping.usage;
    const first = current.findIndex((usage) => usage.plane_id === planeId);
    const rest = current.filter((usage) => usage.plane_id !== planeId);
    const added = byEnum.get(id) ?? [];
    if (first < 0 && !added.length) continue;
    let position = first >= 0 ? current.slice(0, first).filter((usage) => usage.plane_id !== planeId).length : rest.findIndex((usage) => {
      const [leftPlane, leftId] = planeRank(usage.plane_id, planes);
      const [rightPlane, rightId] = planeRank(planeId, planes);
      return leftPlane > rightPlane || (leftPlane === rightPlane && leftId > rightId);
    });
    if (position < 0) position = rest.length;
    const usage = [...rest.slice(0, position), ...added, ...rest.slice(position)];
    if (JSON.stringify(usage) !== JSON.stringify(current)) {
      entry.mapping = { ...entry.mapping, usage };
      entry.changed = true;
    }
  }
}

export function usageOf(contract, sections) {
  const found = [];
  const seen = new Set();
  const add = (id, member) => {
    const key = `${id}\u0000${member}`;
    if (seen.has(key)) return;
    seen.add(key);
    found.push({ id, member });
  };
  const walkItems = (items, name, section) => {
    if (!items) return;
    if (items.enum_ref !== undefined) add(items.enum_ref, `${section}:${name}[]`);
    walk(items.members, `${name}[].`, section);
    if (items.items?.enum_ref !== undefined) add(items.items.enum_ref, `${section}:${name}[][]`);
  };
  const walk = (members, prefix, section) => {
    for (const member of members ?? []) {
      const name = `${prefix}${member.name}`;
      if (member.enum_ref !== undefined) add(member.enum_ref, `${section}:${name}`);
      walkItems(member.items, name, section);
      walk(member.members, `${name}.`, section);
    }
  };
  for (const [, section] of sections) walk(contract[section]?.members, "", section);
  walk(contract.body?.members, "", "body");
  walkItems(contract.body?.root?.items, "", "body");
  for (const variant of contract.response.variants) {
    walk(variant.members, "", "response");
    walkItems(variant.root?.items, "", "response");
  }
  return found;
}
