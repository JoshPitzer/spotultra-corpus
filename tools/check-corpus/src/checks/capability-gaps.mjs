import { checkNames, say } from "../diagnostics.mjs";
import { indexedOperations } from "../corpus/inventory.mjs";
import { isRecord } from "../corpus/json-values.mjs";
import { retiredOperations } from "../corpus/retired.mjs";
import { failure } from "./failure.mjs";
import { at, shapeOf } from "./shape.mjs";

export const capabilityGapsCheck = { name: checkNames.capabilityGaps, run };

function run(corpus) {
  const settings = corpus.config.capability_gaps;
  const file = settings.file;
  const document = corpus.json(file);
  if (document === undefined) return [];
  const report = (code, message) => failure(code, file, message);
  const shapeFailures = shapeOf(document, "root", "", settings, corpus.config.shape_types).map((message) => report("capability_gaps_shape", message));
  if (shapeFailures.length > 0) return shapeFailures;
  return [
    ...emptyValues(document, settings).map((message) => report("capability_gaps_empty", message)),
    ...gapFailures(corpus, document.gaps, settings).map(([code, message]) => report(code, message)),
  ];
}

function emptyValues(document, settings) {
  const lists = new Set(settings.non_empty_lists);
  const visit = (value, location, key) => {
    if (typeof value === "string") return value.trim() === "" ? [say("empty", { location })] : [];
    if (Array.isArray(value)) {
      const empty = value.length === 0 && lists.has(key) ? [say("empty", { location })] : [];
      return [...empty, ...value.flatMap((item, position) => visit(item, `${location}[${position}]`, key))];
    }
    if (isRecord(value)) return Object.entries(value).flatMap(([name, child]) => visit(child, at(location, name), name));
    return [];
  };
  return visit(document, "", "");
}

function stemmer({ suffixes, minimum_stem: minimum, kept_after: keptAfter, final_letter: finalLetter }) {
  return (word) => {
    let base = word;
    for (const suffix of suffixes) {
      if (!base.endsWith(suffix) || base.length - suffix.length < minimum) continue;
      if (keptAfter[suffix] === base.charAt(base.length - suffix.length - 1)) continue;
      base = base.slice(0, base.length - suffix.length);
      break;
    }
    return base.length > minimum && base.endsWith(finalLetter) ? base.slice(0, -finalLetter.length) : base;
  };
}

function gapFailures(corpus, gaps, settings) {
  const separator = new RegExp(settings.word_separator, "u");
  const stem = stemmer(settings.stemming);
  const words = (text) => text.normalize(settings.normalization).toLowerCase().split(separator).filter((word) => word.length > 0).map(stem);
  const source = new RegExp(settings.source_pattern, "u");
  const indexed = indexedOperations(corpus);
  const retired = retiredOperations(corpus);
  const seenIds = new Map();
  const failures = [];
  gaps.forEach((gap, position) => {
    const location = `gaps[${position}]`;
    if (seenIds.has(gap.id)) failures.push(["capability_gaps_id_repeated", say("capability_gaps_id_repeated", { location, id: gap.id, first: seenIds.get(gap.id) })]);
    else seenIds.set(gap.id, position);
    const phrases = new Map();
    gap.phrases.forEach((phrase, index) => {
      const terms = words(phrase);
      const phraseAt = `${location}.phrases[${index}]`;
      if (terms.length === 0) {
        failures.push(["capability_gaps_phrase_wordless", say("capability_gaps_phrase_wordless", { phraseAt })]);
        return;
      }
      const key = terms.join(" ");
      if (phrases.has(key)) failures.push(["capability_gaps_phrase_repeated", say("capability_gaps_phrase_repeated", { phraseAt, location, first: phrases.get(key) })]);
      else phrases.set(key, index);
    });
    gap.evidence.forEach((entry, index) => {
      if (!source.test(entry.source)) failures.push(["capability_gaps_source_invalid", say("capability_gaps_source_invalid", { location, index })]);
    });
    const named = new Map();
    for (const key of settings.operation_keys) {
      (gap[key] ?? []).forEach((entry, index) => {
        const entryAt = `${location}.${key}[${index}].operation`;
        const operation = entry.operation;
        if (!indexed.has(operation)) failures.push(["capability_gaps_operation_unknown", say("capability_gaps_operation_unknown", { entryAt, operation })]);
        else if (retired.has(operation)) failures.push(["capability_gaps_operation_retired", say("capability_gaps_operation_retired", { entryAt, operation })]);
        if (named.has(operation)) failures.push(["capability_gaps_operation_repeated", say("capability_gaps_operation_repeated", { entryAt, operation, first: named.get(operation) })]);
        else named.set(operation, entryAt);
      });
    }
  });
  return failures;
}
