import { say } from "../diagnostics.mjs";
import { contractMembers, parentOf } from "./contract-members.mjs";
import { fieldOf, isRecord } from "./json-values.mjs";

const listOf = (value) => (Array.isArray(value) ? value : []);

const under = (path, object, keys) => object === "" || path === object || path.startsWith(`${object}${keys.separator}`);

function contractView(contract, enumValues, keys) {
  const body = fieldOf(contract, keys.body);
  const members = listOf(fieldOf(body, keys.members));
  const discriminators = listOf(fieldOf(body, keys.discriminators)).filter(isRecord);
  const wrappers = listOf(fieldOf(body, keys.required_wrappers)).filter(isRecord);
  const { resolveMember } = contractMembers(keys);
  const memberAt = (path) => resolveMember(contract, `${keys.body}${keys.section_separator}${path}`)[0];
  const required = [];
  const paths = [];
  const walk = (list, prefix, anchor) => {
    for (const member of list.filter(isRecord)) {
      const path = `${prefix}${member[keys.name]}`;
      paths.push(path);
      if (member[keys.required] === true) required.push({ path, anchor });
      if (Array.isArray(member[keys.members])) walk(member[keys.members], `${path}${keys.separator}`, path);
      let items = member[keys.items];
      let at = path;
      while (isRecord(items)) {
        at = `${at}${keys.element}`;
        paths.push(at);
        walk(listOf(items[keys.members]), `${at}${keys.separator}`, at);
        items = items[keys.items];
      }
    }
  };
  walk(members, "", "");
  const domainOf = (definition) => {
    if (definition[keys.ownership] === keys.derived) return [definition[keys.derived_value]];
    const tag = memberAt(definition[keys.path]);
    const placeholder = fieldOf(tag, keys.enum_placeholder);
    const values = isRecord(placeholder) ? { values: placeholder[keys.enum_values], closed: true } : enumValues(fieldOf(tag, keys.enum_ref));
    return values === undefined || values.closed !== true ? null : values.values;
  };
  const carries = (object) => object === "" || paths.some((path) => under(path, object, keys));
  return { memberAt, required, discriminators, wrappers, domainOf, carries };
}

const anchorOf = (boundary) => (boundary.root ? "" : boundary.element ?? null);

function covers(view, obligation, keys) {
  const { path, boundary, reaches, record, parent } = obligation;
  const anchor = reaches ? anchorOf(boundary) : null;
  if (!view.carries(parent)) return true;
  if (view.wrappers.some((wrapper) => wrapper[keys.path] === path)) return true;
  if (view.discriminators.some((definition) => definition[keys.path] === path)) return true;
  if (view.required.some((entry) => entry.path === path && (entry.anchor === parent || entry.anchor === anchor))) return true;
  if (record && anchor !== null && view.required.some((entry) => entry.anchor === anchor && entry.path.startsWith(`${path}${keys.separator}`))) return true;
  if (reaches && boundary.tag && view.discriminators.some((definition) => definition[keys.path] === boundary.tag && listOf(definition[keys.branches]).some((branch) => branch[keys.value] === boundary.value && listOf(branch[keys.required]).some((entry) => entry === path || (record && entry.startsWith(`${path}${keys.separator}`)))))) return true;
  return view.discriminators.some((definition) => {
    const branches = listOf(definition[keys.branches]);
    if (parentOf(definition[keys.path], keys) !== parent || branches.length === 0 || !branches.every((branch) => listOf(branch[keys.required]).includes(path))) return false;
    const domain = view.domainOf(definition);
    return domain !== null && domain.every((value) => branches.some((branch) => branch[keys.value] === value));
  });
}

function representable(obligation, shapes, keys) {
  const { boundary, record, reaches, path } = obligation;
  if (!boundary.tag) return true;
  if (record && reaches) return false;
  if (reaches) return true;
  const parent = parentOf(path, keys);
  return [...(shapes.get(boundary.tag) ?? new Map())].every(([value, shape]) => value === boundary.value || !shape.objects.has(parent) || shape.required.has(path));
}

export function compareObligations(found, contract, enumValues, keys) {
  const view = contractView(contract, enumValues, keys);
  const sourced = (test) => found.obligations.some(test);
  const problems = [];
  const uncontrolled = (path) => keys.uncontrolled.some((key) => fieldOf(view.memberAt(path), key) !== undefined);
  for (const obligation of found.obligations) {
    if (obligation.inferred || covers(view, obligation, keys)) continue;
    const kind = uncontrolled(obligation.path) || !representable(obligation, found.shapes, keys) ? keys.codes.unrepresentable : keys.codes.missing;
    problems.push({ kind, path: obligation.path, detail: obligation.boundary.tag ? `${obligation.boundary.tag} = ${JSON.stringify(obligation.boundary.value)}` : obligation.boundary.element ?? "" });
  }
  for (const domain of found.domains) {
    if (!view.carries(parentOf(domain.tag, keys))) continue;
    const allowed = view.domainOf(view.discriminators.find((entry) => entry[keys.path] === domain.tag) ?? { [keys.path]: domain.tag });
    if (allowed === null || !allowed.every((value) => domain.values.includes(value))) problems.push({ kind: keys.codes.widened, path: domain.tag, detail: say("domain_beyond", { allowed: JSON.stringify(allowed), values: JSON.stringify(domain.values) }) });
  }
  for (const entry of view.required) {
    if (!sourced((obligation) => obligation.path === entry.path && (obligation.parent === entry.anchor || (obligation.reaches && anchorOf(obligation.boundary) === entry.anchor)))) problems.push({ kind: keys.codes.exceeded, path: entry.path, detail: keys.required });
  }
  for (const wrapper of view.wrappers) {
    const always = wrapper[keys.when] === keys.always;
    if (!sourced((obligation) => obligation.path === wrapper[keys.path] && (!always || (obligation.boundary.root === true && obligation.reaches)))) problems.push({ kind: keys.codes.exceeded, path: wrapper[keys.path], detail: `${keys.required_wrappers} ${wrapper[keys.when]}` });
  }
  for (const definition of view.discriminators) {
    for (const branch of listOf(definition[keys.branches])) {
      for (const path of listOf(branch[keys.required])) {
        const holds = sourced((obligation) => obligation.path === path && ((obligation.reaches && obligation.boundary.tag === definition[keys.path] && obligation.boundary.value === branch[keys.value]) || obligation.parent === parentOf(definition[keys.path], keys)));
        if (!holds) problems.push({ kind: keys.codes.exceeded, path, detail: `${definition[keys.path]} = ${JSON.stringify(branch[keys.value])}` });
      }
    }
  }
  return problems;
}
