import { checkNames } from "../diagnostics.mjs";
import { fill } from "../../../shared/template.mjs";
import { contractMembers, parentOf } from "../corpus/contract-members.mjs";
import { fieldOf, isRecord } from "../corpus/json-values.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { failure, shown } from "./failure.mjs";

export const contractControlsCheck = { name: checkNames.contractControls, run };

const listOf = (value) => (Array.isArray(value) ? value.filter(isRecord) : []);

function bodyPaths(members, prefix, keys, found) {
  for (const member of members) {
    const path = `${prefix}${member[keys.name]}`;
    found.push({ path, member });
    if (Array.isArray(member[keys.members])) bodyPaths(listOf(member[keys.members]), `${path}${keys.separator}`, keys, found);
    let items = member[keys.items];
    let at = path;
    while (isRecord(items)) {
      at = `${at}${keys.element}`;
      bodyPaths(listOf(items[keys.members]), `${at}${keys.separator}`, keys, found);
      items = items[keys.items];
    }
  }
  return found;
}

const under = (path, holder, keys) => path === holder || path.startsWith(`${holder}${keys.separator}`);

function run(corpus) {
  const { keys, codes, messages, choose: chooses, minimum_group_members: minimum } = corpus.config.contract_controls;
  const { resolveMember } = contractMembers(keys);
  return corpus.operations.flatMap((operation) => {
    const file = contractFile(corpus.config, operation.folder);
    const contract = corpus.json(file);
    const body = fieldOf(contract, keys.body);
    if (!isRecord(body)) return [];
    const paths = bodyPaths(listOf(body[keys.members]), "", keys, []);
    const credentials = paths.filter(({ member }) => keys.credential.some((key) => member[key] !== undefined)).map(({ path }) => path);
    const required = new Set([...listOf(body[keys.members]).filter((member) => member[keys.required] === true).map((member) => member[keys.name]), ...listOf(body[keys.required_wrappers]).filter((wrapper) => wrapper[keys.when] === keys.always).map((wrapper) => wrapper[keys.path])]);
    const resolves = (path) => resolveMember(contract, `${keys.body}${keys.section_separator}${path}`).length > 0 || paths.some((entry) => entry.path.startsWith(`${path}${keys.separator}`));
    const failures = [];
    const control = (path, what, overlap, guarded = true) => {
      if (typeof path !== "string" || !resolves(path)) failures.push(failure(codes.unresolved, file, fill(messages.unresolved, { what, path: shown(path) })));
      else if (guarded && credentials.some((credential) => under(path, credential, keys) || (overlap && under(credential, path, keys)))) failures.push(failure(codes.credential, file, fill(messages.credential, { what, path: shown(path) })));
    };
    for (const wrapper of listOf(body[keys.required_wrappers])) control(wrapper[keys.path], keys.required_wrappers, false);
    for (const definition of listOf(body[keys.discriminators])) {
      control(definition[keys.path], keys.discriminators, true);
      for (const branch of listOf(definition[keys.branches])) for (const member of branch[keys.members] ?? []) control(member, `${keys.discriminators} ${shown(definition[keys.path])} ${keys.members}`, false, false);
    }
    for (const group of listOf(body[keys.member_groups])) {
      const members = Array.isArray(group[keys.members]) ? group[keys.members] : [];
      const shape = `${keys.member_groups} ${shown(members)}`;
      if (!chooses.includes(group[keys.choose])) failures.push(failure(codes.group, file, fill(messages.choice, { shape, choose: keys.choose, value: shown(group[keys.choose]) })));
      if (members.length < minimum || new Set(members).size !== members.length) failures.push(failure(codes.group, file, fill(messages.distinct, { shape, minimum })));
      if (new Set(members.map((member) => parentOf(String(member), keys))).size > 1 || members.some((member) => String(member).endsWith(keys.element))) failures.push(failure(codes.group, file, fill(messages.siblings, { shape })));
      for (const member of members.filter((entry) => required.has(entry))) failures.push(failure(codes.group, file, fill(messages.required, { shape, member: shown(member) })));
      for (const member of members) control(member, keys.member_groups, false);
    }
    return failures;
  });
}
