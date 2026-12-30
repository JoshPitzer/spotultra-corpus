import { checkNames } from "../diagnostics.mjs";
import { enumDefinitions } from "../corpus/inventory.mjs";
import { fieldOf, isRecord } from "../corpus/json-values.mjs";
import { contractFile, itemDefinitionFile, partContentFiles } from "../corpus/layout.mjs";
import { diagnostic, failure } from "./failure.mjs";
import { shapeOf } from "./shape.mjs";

export const itemDefinitionsCheck = { name: checkNames.itemDefinitions, run };

function run(corpus) {
  const malformed = shapeFailures(corpus);
  return malformed.length > 0 ? malformed : [...indexFailures(corpus), ...numberFailures(corpus), ...caseFailures(corpus), ...partFailures(corpus), ...placeholderFailures(corpus), ...referenceFailures(corpus)];
}

function shapeFailures(corpus) {
  const { items, shape_types: types } = corpus.config;
  const check = (file, shape) => shapeOf(corpus.json(file), shape, "", items, types).map((message) => failure("item_definition_shape", file, message));
  return [
    ...check(items.index, items.roles.index),
    ...corpus.itemDefinitions.flatMap(({ folder }) => [
      ...check(itemDefinitionFile(corpus.config, folder), items.roles.definition),
      ...partContentFiles(corpus, folder).flatMap((file) => check(file, items.roles.content)),
    ]),
  ];
}

const indexed = (corpus) => corpus.json(corpus.config.items.index)[corpus.config.items.keys.items];

function indexFailures(corpus) {
  const { index, keys } = corpus.config.items;
  const entries = indexed(corpus);
  const folders = new Set(corpus.itemDefinitions.map(({ id }) => Number(id)));
  const ids = new Set(entries.map((entry) => entry[keys.id]));
  const repeated = keys.distinct.flatMap((key) => {
    const values = entries.map((entry) => entry[key]);
    return values.filter((value, position) => values.indexOf(value) < position).map((value) => diagnostic("item_index_repeated", index, { key, value }));
  });
  return [
    ...repeated,
    ...[...ids].filter((id) => !folders.has(id)).map((id) => diagnostic("item_folder_missing", index, { id })),
    ...corpus.itemDefinitions.filter(({ id }) => !ids.has(Number(id))).map(({ folder }) => diagnostic("item_folder_unlisted", folder, { index })),
  ];
}

function numberFailures(corpus) {
  const { index, keys } = corpus.config.items;
  const document = corpus.json(index);
  const last = document[keys.last_id];
  const live = document[keys.items].map((entry) => entry[keys.id]);
  const retired = document[keys.retired].map((entry) => entry[keys.id]);
  const given = new Set([...live, ...retired]);
  const numbers = Array.from({ length: Math.max(last, 0) }, (_, position) => position + 1);
  return [
    ...numbers.filter((id) => !given.has(id)).map((id) => diagnostic("item_number_unrecorded", index, { id, items: keys.items, retired: keys.retired })),
    ...retired.filter((id, position) => live.includes(id) || retired.indexOf(id) < position).map((id) => diagnostic("item_number_reused", index, { id })),
    ...[...given].filter((id) => !numbers.includes(id)).map((id) => diagnostic("item_number_beyond", index, { id, key: keys.last_id, last })),
  ];
}

function statementsIn(value) {
  if (Array.isArray(value)) return value.flatMap(statementsIn);
  return isRecord(value) ? [value, ...Object.values(value).flatMap(statementsIn)] : [];
}

function casesTaken(corpus) {
  const { items: { keys }, operation: { value_source: valueSource } } = corpus.config;
  const links = corpus.operations.flatMap((operation) => fieldOf(corpus.json(`${operation.folder}/${valueSource}`), keys.content) ?? []);
  return (id, { replaces }) => links.some((link) => link[keys.reference] === id && (link[keys.replaces] === true) === replaces);
}

function caseFailures(corpus) {
  const { cases, keys } = corpus.config.items;
  const taken = casesTaken(corpus);
  return corpus.itemDefinitions.flatMap(({ folder, id }) => [itemDefinitionFile(corpus.config, folder), ...partContentFiles(corpus, folder)].flatMap((file) => {
    const statements = statementsIn(corpus.json(file));
    const twice = statements.filter((entry) => Object.hasOwn(entry, keys.required) && Object.hasOwn(entry, keys.required_on));
    const stated = cases.flatMap((entry) => [
      ...(statements.some((statement) => Object.hasOwn(statement, entry.text)) ? [{ entry, key: entry.text }] : []),
      ...(statements.some((statement) => statement[keys.required_on] === entry.name) ? [{ entry, key: `${keys.required_on} ${entry.name}` }] : []),
    ]);
    return [
      ...twice.map((statement) => diagnostic("item_required_twice", file, { name: statement[keys.name] ?? statement[keys.path], key: keys.required, other: keys.required_on })),
      ...stated.filter(({ entry }) => !taken(Number(id), entry)).map(({ key }) => diagnostic("item_case_unused", file, { key, id })),
    ];
  }));
}

function partFailures(corpus) {
  const { keys } = corpus.config.items;
  return corpus.itemDefinitions.flatMap(({ folder }) => {
    const file = itemDefinitionFile(corpus.config, folder);
    const members = new Set(partContentFiles(corpus, folder).flatMap((content) => corpus.json(content)[keys.members].map((member) => member[keys.name])));
    return corpus.json(file)[keys.parts]
      .map((part) => part[keys.file_names])
      .filter((member) => member !== undefined && !members.has(member))
      .map((member) => diagnostic("item_part_member_unknown", file, { key: keys.file_names, member }));
  });
}

function placeholderFailures(corpus) {
  const { keys } = corpus.config.items;
  const pattern = new RegExp(corpus.config.operation.template_placeholder, "g");
  return corpus.itemDefinitions.flatMap(({ folder }) => {
    const file = itemDefinitionFile(corpus.config, folder);
    const document = corpus.json(file);
    const used = new Set(document[keys.parts].flatMap((part) => [...part[keys.path].matchAll(pattern)].map((match) => match[1])));
    const names = (document[keys.placeholders] ?? []).map((placeholder) => placeholder[keys.name]);
    const report = (code, name) => diagnostic(code, file, { key: keys.placeholders, name });
    return [
      ...names.filter((name, position) => names.indexOf(name) < position).map((name) => report("item_placeholder_repeated", name)),
      ...names.filter((name) => !used.has(name)).map((name) => report("item_placeholder_unused", name)),
    ];
  });
}

function referenceFailures(corpus) {
  const { items, enum: enums, operation: { value_source: valueSource, contract_keys: names } } = corpus.config;
  const { keys } = items;
  const ids = new Set(indexed(corpus).map((entry) => entry[keys.id]));
  const definitions = enumDefinitions(corpus);
  return corpus.operations.flatMap((operation) => {
    const file = `${operation.folder}/${valueSource}`;
    return (fieldOf(corpus.json(file), keys.content) ?? []).filter((entry) => entry[keys.reference] !== undefined).flatMap((entry) => {
      const id = entry[keys.reference];
      if (!ids.has(id)) return [diagnostic("item_definition_unknown", file, { key: keys.reference, id })];
      const address = `${entry[keys.input]}${names.separator}${keys.format}`;
      const allowed = corpus.members.resolveMember(corpus.json(contractFile(corpus.config, operation.folder)), address)
        .filter((member) => member[enums.ref_key] !== undefined)
        .map((member) => definitions.get(member[enums.ref_key])?.[enums.definition_keys.values] ?? []);
      const parts = corpus.json(itemDefinitionFile(corpus.config, `${items.definitions}/${id}`))?.[keys.parts] ?? [];
      const formats = new Set(parts.flatMap((part) => part[keys.formats] ?? []));
      return [...formats].filter((format) => allowed.some((values) => !values.includes(format))).map((format) => diagnostic("item_format_unknown", file, { format, address, id }));
    });
  });
}
