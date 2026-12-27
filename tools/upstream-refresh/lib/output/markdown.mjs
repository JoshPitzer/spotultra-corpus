import { report, format } from "../config/text.mjs";
import { classes, display, pages as pagePolicy, sourceKinds } from "../config/policy.mjs";
import { CLASSES, EXCLUDED } from "../vocabulary.mjs";

function cell(value) {
  return String(value ?? "").replace(/[\\|]/g, "\\$&").replace(/\n/g, " ");
}

function table(header, rows) {
  if (!rows.length) return report.emptyTable;
  const lines = [`| ${header.join(" | ")} |`, `| ${header.map(() => "---").join(" | ")} |`];
  for (const row of rows) lines.push(`| ${row.map(cell).join(" | ")} |`);
  return `${lines.join("\n")}\n`;
}

function evidence(record) {
  const found = record.upstream?.evidence ?? record.evidence ?? record.previousEvidence;
  if (!found) return "";
  return found.url ?? found.mentions?.[0] ?? "";
}

function describe(difference) {
  if ("added" in difference) {
    const parts = [];
    if (difference.added.length) parts.push(`+${difference.added.join(", +")}`);
    if (difference.removed.length) parts.push(`-${difference.removed.join(", -")}`);
    return `${difference.aspect}: ${parts.join(" ")}`;
  }
  return format(report.difference, difference.aspect, difference.corpus ?? report.none, difference.upstream ?? report.none);
}

function inputsSection(result) {
  const rows = Object.entries(result.inputs.sources).map(([id, state]) => [
    id,
    state.kind === sourceKinds.learn ? format(report.learnState, state.toc, state.pages, state.digest.slice(0, display.digestCharacters)) : format(report.gitState, state.repository, state.commit),
    state.kind === sourceKinds.learn ? format(report.retrieved, state.retrieved) : format(report.committed, state.committed),
  ]);
  const previous = result.inputs.previous ? format(report.previous, result.inputs.previous.file) : report.noPrevious;
  const drops = (result.inputs.acceptedDrops ?? []).map((drop) => format(report.acceptedDrop, drop.source, drop.previous, drop.current)).join("");
  return format(report.inputs, result.asOf, table(report.inputsColumns, rows), previous, configurationLine(result), drops);
}

function configurationLine(result) {
  if (!result.inputs.previous) return "";
  const entries = Object.entries(result.configuration);
  const unknown = entries.filter(([, entry]) => entry.matchesPrevious === null).map(([id]) => id);
  const differing = entries.filter(([, entry]) => entry.matchesPrevious === false).map(([id]) => id);
  if (!unknown.length && !differing.length) return report.sameConfiguration;
  const parts = [];
  if (differing.length) parts.push(format(report.differentConfiguration, differing.join(", ")));
  if (unknown.length) parts.push(format(report.unknownConfiguration, unknown.join(", ")));
  return format(report.configuration, parts.join(report.conjunction));
}

function summarySection(result) {
  const rows = Object.entries(result.summary).map(([plane, values]) => [plane, ...CLASSES.map((name) => values[name]), values[EXCLUDED] ?? 0]);
  return format(report.summary, table([...report.summaryColumns, ...CLASSES, EXCLUDED], rows));
}

function retiredDetail(record) {
  const replaced = record.replacedBy.length ? format(report.replacedBy, record.replacedBy.join(", ")) : report.noReplacement;
  return record.republished ? format(report.republished, replaced) : replaced;
}

function detailOf(record, name) {
  if (name === classes.deprecated) return format(report.deprecation, record.deprecation.date ?? report.noDate, record.deprecation.datePassed ? report.datePassed : "", record.deprecation.statement);
  if (name === classes.retired) return retiredDetail(record);
  return (record.differences ?? []).map(describe).join("; ");
}

function operationsSection(result, name) {
  const records = result.operations.filter((record) => record.class === name);
  const rows = records.map((record) => [
    `${record.plane}/${record.id}`,
    record.operationId,
    `${record.method} ${record.path}`,
    detailOf(record, name),
    evidence(record),
  ]);
  return format(report.operations, name, records.length, table(report.operationColumns, rows));
}

function newSection(result) {
  const rows = result.new.map((record) => [
    record.plane,
    record.key,
    record.operationId ?? "",
    [record.previouslyPublished ? report.previouslyPublished : "", record.preview ? report.preview : "", record.deprecated ? report.deprecated : "", record.onlyInVersion ? format(report.onlyInVersion, record.onlyInVersion) : "", record.duplicates ? format(report.duplicateCount, record.duplicates.length) : ""]
      .filter(Boolean)
      .join(", "),
    evidence(record),
  ]);
  return format(report.newSection, classes.new, result.new.length, table(report.newColumns, rows));
}

function basisOf(exclusion) {
  return exclusion.coveredBy === undefined ? format(report.basis, exclusion.basis, exclusion.date) : format(report.coveredBasis, exclusion.basis, exclusion.coveredBy, exclusion.date);
}

function excludedSection(result) {
  const records = result.excluded ?? [];
  const rows = records.map((record) => [record.plane, record.source, record.key, basisOf(record.exclusion), record.exclusion.evidence]);
  return format(report.excludedSection, EXCLUDED, records.length, table(report.excludedColumns, rows));
}

function exclusionReviewSection(result) {
  const records = result.exclusionReview ?? [];
  const rows = records.map((record) => [record.plane, record.source, record.key, format(report.reviewReasons[record.reason], (record.corpus ?? []).join(", ")), basisOf(record.exclusion)]);
  return format(report.exclusionReview, records.length, table(report.exclusionReviewColumns, rows));
}

function duplicatesSection(result) {
  const records = [...result.operations.filter((record) => record.upstream?.duplicates).map((record) => ({ ...record.upstream, source: record.source, key: record.key })), ...result.new.filter((record) => record.duplicates)];
  const unique = [...new Map(records.map((record) => [`${record.source} ${record.key}`, record])).values()];
  const rows = unique.map((record) => [record.source, record.key, evidence({ evidence: record.evidence }), record.duplicates.map((found) => evidence({ evidence: found })).join(report.lineBreak)]);
  return format(report.duplicates, rows.length, table(report.duplicateColumns, rows));
}

function replacementsSection(result) {
  const rows = result.replacements.map((entry) => [
    entry.operation,
    entry.class,
    entry.corpus.map((candidate) => format(report.corpusCandidate, candidate.target, candidate.reasons.join("; "))).join(report.lineBreak),
    entry.upstream.map((candidate) => candidate.upstream).join(report.lineBreak),
  ]);
  return format(report.replacements, table(report.replacementColumns, rows));
}

function pagesSection({ pages }) {
  const summary = Object.entries(pages.summary).filter(([, count]) => count > 0);
  const rows = pagePolicy.listed.flatMap((name) => pages.entries.filter((entry) => entry.class === name)).map((entry) => [entry.class, entry.url, entry.items.join(", "), entry.detail]);
  return format(report.pages, pages.entries.length, pages.retrieved, pages.previous ?? report.pagesUncompared, table(report.pagesSummaryColumns, summary), table(report.pagesColumns, rows));
}

export function renderMarkdown(result) {
  const parts = [
    report.title,
    inputsSection(result),
    summarySection(result),
    newSection(result),
    exclusionReviewSection(result),
    excludedSection(result),
    ...CLASSES.filter((name) => name !== classes.new && name !== classes.unchanged).map((name) => operationsSection(result, name)),
    duplicatesSection(result),
    replacementsSection(result),
    pagesSection(result),
  ];
  return parts.join("\n");
}
