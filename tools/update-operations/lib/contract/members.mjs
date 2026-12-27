import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";
import { codeUnitCompare } from "../order.mjs";
import { deref, discriminatorOf, enumOf, propertiesOf, refName, requiredOf, schemaChain, schemaType } from "../spec/schema.mjs";

function firstOf(definitions, schema, key) {
  return schemaChain(definitions, schema).find((part) => part[key] !== undefined)?.[key];
}

function presenceKey(mode) {
  return mode === "request" ? "required" : "always_present";
}

function constraints(context, schema) {
  const detail = {};
  for (const [from, to] of context.rules.constraints) {
    const value = firstOf(context.definitions, schema, from);
    if (value !== undefined) detail[to] = value;
  }
  return detail;
}

export function objectConstraints(context, schema) {
  const detail = {};
  for (const [from, to] of context.rules.objectConstraints) {
    const value = firstOf(context.definitions, schema, from);
    if (value !== undefined) detail[to] = value;
  }
  return detail;
}

function requestOnly(context, schema, mode) {
  if (mode !== "request") return [];
  return context.rules.requestAnnotations.flatMap(([annotation, key, replaced]) => {
    const value = firstOf(context.definitions, schema, annotation);
    return value === undefined ? [] : [{ key, value, replaced }];
  });
}

function scalarDetail(context, schema, mode) {
  const detail = {};
  const stated = requestOnly(context, schema, mode);
  const format = firstOf(context.definitions, schema, "format");
  if (format && context.rules.formats.includes(format)) detail.format = format;
  const values = enumOf(context.definitions, schema, context.rules.swagger);
  if (values) {
    detail.enum = { values: values.values, closed: mode === "request" ? true : values.closed, type: schemaType(context.definitions, schema) ?? context.rules.defaultTypes.member };
    if (values.definition) detail.enum.definition = values.definition;
  }
  const declared = { ...detail, ...constraints(context, schema) };
  for (const { replaced } of stated) delete declared[replaced];
  return { ...declared, ...Object.fromEntries(stated.map(({ key, value }) => [key, value])) };
}

function isRecord(context, schema) {
  return propertiesOf(context.definitions, schema).length > 0;
}

function annotations(context, property) {
  const extra = {};
  for (const [annotation, key] of context.rules.memberAnnotations) {
    const value = property?.[annotation] ?? deref(context.definitions, property)[annotation];
    if (value !== undefined) extra[key] = value;
  }
  return extra;
}

function annotatedType(context, schema) {
  return context.rules.memberTypeAnnotations.find(([annotation]) => (schema?.[annotation] ?? deref(context.definitions, schema)[annotation]) === true)?.[1];
}

function itemsOf(context, schema, mode, stack, owner) {
  const items = firstOf(context.definitions, schema, "items") ?? {};
  const annotated = annotatedType(context, items);
  if (annotated) return { type: annotated };
  const type = schemaType(context.definitions, items) ?? context.rules.defaultTypes.item;
  const name = refName(items);
  if (type === "object" && isRecord(context, items) && !(name && stack.includes(name))) {
    const frame = { prefix: "", present: true, rooted: false, branch: false, stack: name ? [...stack, name] : stack, path: `${owner}[].` };
    const nested = collect(context, items, mode, frame);
    const branchMembers = [...nested.branchMembers];
    const root = branchesOf(context, items, mode, frame, nested.members, branchMembers, nested.wrappers);
    context.lifted.push(...root, ...nested.discriminators);
    context.containers.push(...nested.containers);
    context.wrappers.push(...nested.wrappers);
    return { type: "object", ...(mode === "request" ? objectConstraints(context, items) : {}), members: [...nested.members, ...branchMembers] };
  }
  if (type === "array") return { type, items: itemsOf(context, items, mode, stack, `${owner}[]`) };
  return { type, ...scalarDetail(context, items, mode) };
}

function leaf(context, mode, name, schema, present, stack, path) {
  const annotated = annotatedType(context, schema);
  if (annotated) return { name, type: annotated, [presenceKey(mode)]: present, ...annotations(context, schema) };
  const type = schemaType(context.definitions, schema) ?? context.rules.defaultTypes.member;
  const nullable = context.rules.swagger.nullableKeys.some((key) => schema?.[key] === true) ? { nullable: true } : {};
  const member = { name, type, [presenceKey(mode)]: present, ...nullable, ...annotations(context, schema) };
  const ref = refName(schema);
  if (type === "object" && ref && stack.includes(ref)) return { ...member, recursive: true };
  if (type === "array") return { ...member, ...constraints(context, schema), items: itemsOf(context, schema, mode, stack, `${path}${name}`) };
  if (type === "object") return member;
  return { ...member, ...scalarDetail(context, schema, mode) };
}

function withoutEnum(member) {
  const { enum: dropped, ...rest } = member;
  return rest;
}

function enumKey(values) {
  return JSON.stringify({ type: values.type, closed: values.closed, values: [...values.values].map(String).sort(codeUnitCompare) });
}

function agreed(context, path, left, right) {
  const differing = [...new Set([...Object.keys(left), ...Object.keys(right)])].filter((key) => JSON.stringify(left[key]) !== JSON.stringify(right[key]));
  const unsettled = differing.filter((key) => key === "type" || context.rules.memberAnnotations.some(([, annotated]) => annotated === key));
  if (unsettled.length) throw new Error(fill(diagnostics.unsettledElement, { plane: context.plane, name: path, keys: unsettled.join(", ") }));
  return Object.fromEntries(Object.entries(left).filter(([key]) => !differing.includes(key)));
}

function elementType(element) {
  return element.items ? `${element.type} of ${elementType(element.items)}` : element.type;
}

function untypedElements(context, mode, path, elements) {
  const types = [...new Set(elements.map(elementType))].sort(codeUnitCompare);
  return new Error(fill(diagnostics.untypedElements, { plane: context.plane, mode, name: path, types: types.join(", ") }));
}

function sharedElement(context, mode, path, left, right) {
  if (elementType(left) !== elementType(right)) throw untypedElements(context, mode, path, [left, right]);
  const { members: ownMembers, items, ...ownRest } = left;
  const { members: otherMembers, items: otherItems, ...otherRest } = right;
  const element = { ...agreed(context, path, ownRest, otherRest), ...(items && otherItems ? { items: sharedElement(context, mode, `${path}[]`, items, otherItems) } : {}) };
  if ((ownMembers ?? otherMembers) === undefined) return element;
  const own = ownMembers ?? [];
  const others = otherMembers ?? [];
  const optional = (member) => ({ ...member, [presenceKey(mode)]: false });
  return {
    ...element,
    members: [
      ...own.map((member) => {
        const other = others.find((candidate) => candidate.name === member.name);
        return other ? sharedMember(context, mode, `${path}.${member.name}`, member, other) : optional(member);
      }),
      ...others.filter((member) => !own.some((known) => known.name === member.name)).map(optional),
    ],
  };
}

function sharedMember(context, mode, path, left, right) {
  const presence = presenceKey(mode);
  const { [presence]: ownPresence, nullable, enum: own, items, ...rest } = left;
  const { [presence]: otherPresence, nullable: otherNullable, enum: other, items: otherItems, ...others } = right;
  return {
    ...agreed(context, path, rest, others),
    [presence]: ownPresence && otherPresence,
    ...(nullable || otherNullable ? { nullable: true } : {}),
    ...(own && other && enumKey(own) === enumKey(other) ? { enum: own } : {}),
    ...(items && otherItems ? { items: sharedElement(context, mode, `${path}[]`, items, otherItems) } : {}),
  };
}

function addBranchMember(context, mode, path, branchMembers, member, typedLater = false) {
  const at = branchMembers.findIndex((existing) => existing.name === member.name);
  if (at < 0) branchMembers.push(member);
  else if (branchMembers[at].items && member.items && !typedLater) branchMembers[at] = { ...branchMembers[at], items: sharedElement(context, mode, `${path}${member.name}[]`, branchMembers[at].items, member.items) };
}

function settleEnums(branchMembers, carried) {
  for (const [name, enums] of carried) {
    const at = branchMembers.findIndex((member) => member.name === name);
    const plain = withoutEnum(branchMembers[at]);
    const kinds = new Set(enums.map(enumKey));
    branchMembers[at] = kinds.size === 1 ? { ...plain, enum: enums[0] } : plain;
  }
}

function scoped(nested, entries, scope, value) {
  for (const entry of entries) {
    if (entry.scope) {
      if (!nested.some((known) => JSON.stringify(known) === JSON.stringify(entry))) nested.push(entry);
      continue;
    }
    const same = nested.find((known) => known.scope?.path === scope && JSON.stringify({ ...known, scope: undefined }) === JSON.stringify({ ...entry, scope: undefined }));
    if (same) same.scope.values.push(value);
    else nested.push({ path: entry.path, scope: { path: scope, values: [value] }, branches: entry.branches });
  }
}

function parentOf(path) {
  return path.slice(0, path.lastIndexOf("."));
}

function sharedWrappers(found, owned, path) {
  const kept = [];
  for (const [index, wrappers] of found.entries()) {
    for (const wrapper of wrappers) {
      const parent = `${parentOf(wrapper.path)}.`;
      const holds = owned.every((own, other) => other === index || !own.some((member) => `${path}${member.name}`.startsWith(parent)) || found[other].some((entry) => entry.path === wrapper.path && entry.when === wrapper.when));
      if (holds && !kept.some((entry) => entry.path === wrapper.path)) kept.push(wrapper);
    }
  }
  return kept;
}

function restrictTag(members, name, switcher) {
  const tag = members.find((member) => member.name === name);
  if (!switcher.restricted || !tag?.enum) return;
  const { definition, ...values } = tag.enum;
  tag.enum = { ...values, values: switcher.subtypes.map((subtype) => subtype.value), restricted: true };
}

function branchesOf(context, schema, mode, { prefix, stack, path }, knownMembers, branchMembers, wrappers) {
  const switcher = discriminatorOf(context.definitions, schema, context.rules.swagger.discriminatorValue);
  if (!switcher || !switcher.subtypes.length) return [];
  const self = `${path}${prefix}${switcher.property}`;
  const known = new Set(knownMembers.map((member) => member.name));
  const inherited = new Set(propertiesOf(context.definitions, { $ref: `#/definitions/${switcher.baseName}` }).map(([name]) => name));
  restrictTag(knownMembers, `${prefix}${switcher.property}`, switcher);
  const branches = [];
  const owned = [];
  const found = [];
  const nested = [];
  const carried = new Map();
  const ordered = [...switcher.subtypes].sort((left, right) => codeUnitCompare(String(left.value), String(right.value)));
  for (const subtype of ordered) {
    const extra = collect(context, subtype.schema, mode, { prefix, present: true, rooted: false, branch: true, stack: [...stack, subtype.name], path });
    const own = extra.members.filter((member) => !inherited.has(member.name.slice(prefix.length).split(".")[0]));
    for (const member of own) {
      if (known.has(member.name)) continue;
      addBranchMember(context, mode, path, branchMembers, member, elementsDiffer(sameMember([...owned, own], member.name)));
      if (member.enum) carried.set(member.name, [...(carried.get(member.name) ?? []), member.enum]);
    }
    for (const member of extra.branchMembers) if (!known.has(member.name)) addBranchMember(context, mode, path, branchMembers, member);
    scoped(nested, extra.discriminators, self, subtype.value);
    context.containers.push(...extra.containers);
    owned.push(own);
    found.push(extra.wrappers);
    branches.push({
      value: subtype.value,
      members: own.map((member) => `${path}${member.name}`),
      required: own.filter((member) => extra.held.includes(member.name)).map((member) => `${path}${member.name}`),
    });
  }
  wrappers.push(...sharedWrappers(found, owned, path));
  settleEnums(branchMembers, carried);
  dropShadowed(path, branches, branchMembers, known);
  typeByBranch(context, mode, path, branches, owned, branchMembers);
  return [{ path: self, branches }, ...nested];
}

function dropShadowed(path, branches, branchMembers, known) {
  const names = [...known, ...branchMembers.map((member) => member.name)];
  const shadowed = branchMembers.filter((member) => member.type === "object" && member.members === undefined && names.some((name) => name.startsWith(`${member.name}.`)));
  for (const member of shadowed) {
    branchMembers.splice(branchMembers.indexOf(member), 1);
    const full = `${path}${member.name}`;
    for (const branch of branches) {
      branch.members = branch.members.filter((name) => name !== full);
      branch.required = branch.required.filter((name) => name !== full);
    }
  }
}

function sameMember(owned, name) {
  return owned.flatMap((own) => own.find((candidate) => candidate.name === name) ?? []);
}

function elementsDiffer(carried) {
  return carried.every((candidate) => candidate.items) && new Set(carried.map((candidate) => elementType(candidate.items))).size > 1;
}

function typed(context, descriptor) {
  const kept = Object.fromEntries(context.rules.branchTypeKeys.map((key) => [key, descriptor[key]]).filter(([, value]) => value !== undefined));
  return descriptor.items ? { ...kept, items: typed(context, descriptor.items) } : kept;
}

function typedMember(context, mode, path, member, carried) {
  const scalar = new Set(context.rules.scalarTypes);
  const types = carried.map((candidate) => candidate.type);
  if (elementsDiffer(carried)) {
    const elements = carried.map((candidate) => candidate.items);
    const plain = (element) => element.items ? plain(element.items) : scalar.has(element.type);
    if (mode !== "response" || !elements.every(plain)) throw untypedElements(context, mode, `${path}${member.name}[]`, elements);
    return { ...member, items: { type: context.rules.vocabulary.branchTypedItems } };
  }
  if (!types.every((type) => scalar.has(type)) || new Set(types).size < 2) return undefined;
  if (carried.some((candidate) => context.rules.branchTypedUnfit[mode].some((key) => candidate[key] !== undefined))) return undefined;
  return Object.fromEntries(
    context.rules.branchTypedKeys[mode]
      .map((key) => [key, key === "type" ? context.rules.vocabulary.branchTypedScalar : member[key]])
      .filter(([, value]) => value !== undefined),
  );
}

function typeByBranch(context, mode, path, branches, owned, branchMembers) {
  for (const [index, member] of branchMembers.entries()) {
    const settled = typedMember(context, mode, path, member, sameMember(owned, member.name));
    if (settled === undefined) continue;
    branchMembers[index] = settled;
    owned.forEach((own, position) => {
      const [carrier] = sameMember([own], member.name);
      if (carrier !== undefined) (branches[position].member_types ??= []).push({ path: `${path}${member.name}`, ...typed(context, carrier) });
    });
  }
}

function distinct(entries) {
  const seen = new Set();
  return entries.filter((entry) => {
    const key = JSON.stringify(entry);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function wrapperOf(context, { present, rooted, branch, path }, name) {
  const words = context.rules.vocabulary;
  if (!present) return { path: `${path}${name}`, when: words.wrapperParentPresent };
  if (branch) return null;
  return { path: `${path}${name}`, when: rooted ? words.wrapperAlways : words.wrapperParentPresent };
}

function collect(context, schema, mode, frame) {
  const { prefix, present, branch, stack, path } = frame;
  const members = [];
  const discriminators = [];
  const branchMembers = [];
  const wrappers = [];
  const containers = [];
  const held = [];
  const required = requiredOf(context.definitions, schema);
  for (const [name, property] of propertiesOf(context.definitions, schema)) {
    const childPresent = present && required.has(name);
    const fullName = `${prefix}${name}`;
    const ref = refName(property);
    const type = schemaType(context.definitions, property);
    const nestedStack = ref ? [...stack, ref] : stack;
    const wrapper = required.has(name) ? wrapperOf(context, frame, fullName) : null;
    if (type === "object" && isRecord(context, property) && !(ref && stack.includes(ref))) {
      if (mode === "request") {
        for (const [keyword] of context.rules.objectConstraints) {
          if (firstOf(context.definitions, property, keyword) !== undefined) throw new Error(fill(diagnostics.flattenedObjectConstraint, { plane: context.plane, name: `${path}${fullName}`, keyword }));
        }
      }
      const child = { ...frame, prefix: `${fullName}.`, present: childPresent, stack: nestedStack };
      const nested = collect(context, property, mode, child);
      if (wrapper) wrappers.push(wrapper);
      if (context.rules.swagger.nullableKeys.some((key) => property[key] === true)) containers.push(`${path}${fullName}`);
      members.push(...nested.members);
      discriminators.push(...nested.discriminators);
      branchMembers.push(...nested.branchMembers);
      wrappers.push(...nested.wrappers);
      containers.push(...nested.containers);
      held.push(...nested.held);
      discriminators.push(...branchesOf(context, property, mode, child, nested.members, branchMembers, wrappers));
      continue;
    }
    const member = leaf(context, mode, fullName, property, childPresent && !branch, nestedStack, path);
    members.push(member);
    if (childPresent && branch) held.push(fullName);
    else if (wrapper && !childPresent && !context.rules.unwrappedMemberKeys.some((key) => member[key] !== undefined)) wrappers.push(wrapper);
  }
  return { members, discriminators, branchMembers, wrappers, containers, held };
}

function unenforced(wrappers, discriminators) {
  const enforced = new Set(discriminators.flatMap((entry) => [entry.path, ...entry.branches.flatMap((branch) => branch.required)]));
  return distinct(wrappers).filter((wrapper) => !enforced.has(wrapper.path));
}

export function topMembers(context, schema, mode) {
  const described = deref(context.definitions, schema);
  if (mode === "response" && Array.isArray(described.members) && described.properties === undefined) {
    const normalize = (member) => {
      const { _enum, ...value } = member;
      return {
        ...value,
        ...(_enum === undefined ? {} : { enum: _enum }),
        ...(value.members === undefined ? {} : { members: value.members.map(normalize) }),
        ...(value.items === undefined ? {} : { items: normalize(value.items) }),
      };
    };
    return {
      members: structuredClone(described.members).map(normalize),
      discriminators: structuredClone(described.discriminators ?? []),
      wrappers: [],
      containers: structuredClone(described.nullable_containers ?? []),
    };
  }
  const lifted = [];
  const nestedContainers = [];
  const nestedWrappers = [];
  const local = { ...context, lifted, containers: nestedContainers, wrappers: nestedWrappers };
  const frame = { prefix: "", present: true, rooted: true, branch: false, stack: refName(schema) ? [refName(schema)] : [], path: "" };
  const list = collect(local, schema, mode, frame);
  const branchMembers = [...list.branchMembers];
  const root = branchesOf(local, schema, mode, frame, list.members, branchMembers, list.wrappers);
  const discriminators = distinct([...root, ...list.discriminators, ...lifted]);
  return {
    members: [...list.members, ...branchMembers],
    discriminators,
    wrappers: unenforced([...list.wrappers, ...nestedWrappers], discriminators),
    containers: distinct([...list.containers, ...nestedContainers]),
  };
}

export function parameterMember(context, parameter) {
  const schema = parameter.schema ?? parameter;
  const type = schemaType(context.definitions, schema) ?? context.rules.defaultTypes.member;
  const member = { name: parameter.name, type, required: parameter.required === true || parameter.in === "path" };
  if (type === "array") return { ...member, ...constraints(context, schema), items: itemsOf({ ...context, lifted: [], containers: [], wrappers: [] }, schema, "request", [], "") };
  const detail = scalarDetail(context, schema, "request");
  for (const [annotation, key] of context.rules.parameterAnnotations) {
    if (parameter[annotation] !== undefined) detail[key] = parameter[annotation];
  }
  return { ...member, ...detail };
}
