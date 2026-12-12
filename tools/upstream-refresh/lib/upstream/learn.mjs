import { parameterSignature } from "./parameter.mjs";
import { messages, format as message } from "../config/text.mjs";
import { requestLine } from "./request-line.mjs";
import { documentSyntax } from "../config/policy.mjs";
import { byCodeUnit } from "../order.mjs";
import { codeBlocks, firstTable, frontMatter, plain, sections } from "./markdown.mjs";
import { lifecycleOf } from "./lifecycle.mjs";

const { columns, fields: metadata } = documentSyntax;

function requestOf(body) {
  const pattern = requestLine(documentSyntax.learnRequest);
  return codeBlocks(body, documentSyntax.fence).map((block) => pattern(block.trim())).find(Boolean);
}

// Learn stopped sending page_kind in its Markdown front matter. Without it, a page
// with a request line is an operation and a page listing operations is a group.
function inferredKind(body, format) {
  if (requestOf(body)) return format.pageKinds.operation;
  if (sections(body, documentSyntax.sectionLevel).has(format.sections.operations)) return format.pageKinds.other[0];
  return undefined;
}

export function learnPageKind(text, href, format) {
  const { fields, body } = frontMatter(text.replace(/\r\n/g, "\n"));
  const kind = fields[metadata.kind] ?? inferredKind(body, format);
  if (kind === format.pageKinds.operation) return "operation";
  if (format.pageKinds.other.includes(kind)) return "other";
  throw new Error(message(messages.learn.unknownPageKind, href, kind ?? messages.display.none));
}

// Without a uid, the operation is named by its page title after the group name
// ("Admin - Apps GetAppsAsAdmin" gives "Apps GetAppsAsAdmin").
function titledId(title) {
  const at = title.indexOf(documentSyntax.titleSeparator);
  return at < 0 ? title : title.slice(at + documentSyntax.titleSeparator.length);
}

function definitionMembers(definitions, type) {
  if (type.endsWith(documentSyntax.arraySuffix)) return [documentSyntax.root + documentSyntax.array];
  const text = definitions.get(type);
  if (text === undefined) return /^[a-z]/.test(type) ? [documentSyntax.root + type.split(" ")[0]] : [];
  const rows = firstTable(text);
  if (rows.length && columns.value in rows[0]) return [documentSyntax.root + documentSyntax.string];
  return rows.map((row) => row[columns.name]).filter(Boolean).sort(byCodeUnit);
}

function required(value) {
  return value?.toLowerCase() === documentSyntax.required;
}

function pageResponses(table, definitions, href) {
  const responses = {};
  for (const row of table) {
    const status = (row[columns.name] ?? "").match(documentSyntax.learnStatus);
    if (status) responses[status[1]] = definitionMembers(definitions, plain(row[columns.type] ?? ""));
  }
  if (!Object.keys(responses).length) throw new Error(message(messages.learn.noStatus, href));
  return responses;
}

export function parseLearnPage(text, href, rules, format) {
  if (learnPageKind(text, href, format) !== "operation") return null;
  const { fields, body } = frontMatter(text.replace(/\r\n/g, "\n"));
  const request = requestOf(body);
  if (!request) throw new Error(message(messages.learn.noRequest, href));
  const names = format.sections;
  const level2 = sections(body, documentSyntax.sectionLevel);
  const definitions = sections(level2.get(names.definitions) ?? "", documentSyntax.definitionLevel);
  const parameters = firstTable(level2.get(names.parameters) ?? "").map((row) => parameterSignature(row[columns.location], row[columns.name], required(row[columns.required])));
  const headers = firstTable(level2.get(names.headers) ?? "").map((row) => parameterSignature(documentSyntax.header, row[columns.name], required(row[columns.required])));
  const bodyMembers = firstTable(level2.get(names.body) ?? "").map((row) => `${row[columns.name]}${required(row[columns.required]) ? "!" : ""}`);
  const responses = pageResponses(firstTable(level2.get(names.responses) ?? ""), definitions, href);
  const title = body.match(/^# (.+)$/m)?.[1] ?? href;
  const description = body.split("```")[0];
  return {
    operationId: fields[metadata.id] ?? titledId(title),
    method: request[1],
    pathKey: request[2],
    signature: {
      parameters: [...parameters, ...headers].sort(byCodeUnit),
      body: bodyMembers.sort(byCodeUnit),
      responses,
      longRunning: null,
    },
    lifecycle: lifecycleOf({ text: description, title }, rules),
    evidence: { page: href, updated: fields[metadata.updated] ?? null, docsCommit: fields[metadata.commit] ?? null },
  };
}
