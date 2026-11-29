import { checkNames, say } from "../diagnostics.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { definitionFile, mappingFile, registerFile } from "../corpus/layout.mjs";
import { readTable } from "../corpus/markdown-table.mjs";
import { diagnostic, shown } from "./failure.mjs";

export const enumRegisterCheck = { name: checkNames.enumRegister, run };

const textOf = (value, type) => (typeof value === type ? String(value) : undefined);

const fromList = (list, derive) => (Array.isArray(list) ? derive(list) : undefined);

const derivations = {
  text: (value) => textOf(value, "string"),
  boolean: (value) => textOf(value, "boolean"),
  count: (value) => fromList(value, (entries) => String(entries.length)),
  operation_count: (value, settings) => fromList(value, (entries) => String(new Set(entries.map((entry) => fieldOf(entry, settings.mapping_keys.operation))).size)),
  status: (value, settings) => fromList(value, (entries) => entries.length ? settings.register_table.status.used : settings.register_table.status.unused),
};

const sameCells = (cells, expected) =>
  Array.isArray(cells) && cells.length === expected.length && cells.every((cell, position) => cell === expected[position]);

function run(corpus) {
  const file = registerFile(corpus.config);
  const text = corpus.text(file);
  if (text === undefined) return [];
  const table = corpus.config.enum.register_table;
  const headings = table.columns.map((column) => column.heading);
  const { header, rows } = readTable(text);
  if (!sameCells(header, headings)) {
    return [diagnostic("enum_register_header_mismatch", file, { header: shown(header), headings: shown(headings) })];
  }
  const context = {
    corpus,
    table,
    file,
    key: headings.indexOf(table.key),
    enums: new Map(corpus.enums.map((enumeration) => [enumeration.id, enumeration])),
    seen: new Map(),
  };
  const rowFailures = rows.flatMap((row) => checkRow(context, row));
  const missing = corpus.enums
    .filter((enumeration) => !context.seen.has(enumeration.id))
    .map((enumeration) => diagnostic("enum_register_row_missing", file, { id: enumeration.id }));
  return [...rowFailures, ...missing];
}

function checkRow(context, row) {
  const { corpus, table, file, key, enums, seen } = context;
  const id = row.cells[key];
  const label = say("register_line", { line: row.line });
  if (row.cells.length !== table.columns.length || !corpus.isNumericName(id)) {
    return [diagnostic("enum_register_row_malformed", file, { label, length: table.columns.length, key: table.key })];
  }
  if (seen.has(id)) return [diagnostic("enum_register_row_duplicate", file, { label, id, first: seen.get(id) })];
  seen.set(id, row.line);
  const enumeration = enums.get(id);
  if (enumeration === undefined) return [diagnostic("enum_register_row_unknown", file, { label, id })];
  return cellFailures(context, row, enumeration);
}

function cellFailures({ corpus, table, file }, row, enumeration) {
  const label = say("register_enum_line", { line: row.line, id: enumeration.id });
  const sources = {
    definition: definitionFile(corpus.config, enumeration.folder),
    mapping: mappingFile(corpus.config, enumeration.folder),
  };
  return table.columns
    .filter((column) => column.derived !== undefined)
    .flatMap((column) => {
      const { source } = column;
      const field = corpus.config.enum[source === "definition" ? "definition_keys" : "mapping_keys"][column.field];
      const document = corpus.json(sources[source]);
      if (document === undefined) return [];
      const value = fieldOf(document, field);
      const expected = derivations[column.derived](value, corpus.config.enum);
      if (expected === undefined) {
        return [diagnostic("enum_register_source_invalid", file, { label, heading: column.heading, file: sources[source], field, value: shown(value) })];
      }
      const cell = row.cells[table.columns.indexOf(column)];
      if (cell === expected) return [];
      return [diagnostic("enum_register_cell_mismatch", file, { label, heading: column.heading, cell: shown(cell), expected: shown(expected) })];
    });
}
