import { optionLabel } from "../config/commands.mjs";
import { documents, sourceKinds } from "../config/policy.mjs";
import { messages, format } from "../config/text.mjs";
import path from "node:path";
import { isCalendarDate } from "../calendar-date.mjs";
import { sourceById } from "../config.mjs";
import { readJson } from "../files.mjs";
import { refProblem } from "../git.mjs";
import { BASELINE_DOCUMENT } from "../output/baseline.mjs";

function unique(ids, option) {
  const repeated = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (repeated.length) throw new Error(format(messages.arguments.duplicateOption, option, repeated[0]));
  return ids;
}

export function selectedSources(config, ids = []) {
  return ids.length ? unique(ids, optionLabel("source")).filter((id) => id !== config.pages.id).map((id) => sourceById(config, id)) : config.sources;
}

export function pagesSelected(config, ids = []) {
  return !ids.length || ids.includes(config.pages.id);
}

export function refOverrides(config, values = []) {
  const entries = values.map((value) => {
    const separator = value.indexOf("=");
    const id = separator < 0 ? "" : value.slice(0, separator);
    const ref = separator < 0 ? "" : value.slice(separator + 1);
    if (!id || !ref) throw new Error(format(messages.arguments.invalidRefArgument, value));
    const source = sourceById(config, id);
    if (source.kind !== sourceKinds.git) throw new Error(format(messages.arguments.unpinnableSource, value, id, source.kind));
    const problem = refProblem(ref);
    if (problem) throw new Error(format(messages.arguments.invalidRef, value, problem));
    return [id, ref];
  });
  unique(entries.map(([id]) => id), optionLabel("ref"));
  return Object.fromEntries(entries);
}

export function asOfArgument(value) {
  if (!isCalendarDate(value)) throw new Error(format(messages.arguments.invalidDate, value));
  return value;
}

function baselineProblem(document) {
  if (document?.document === documents.comparison) return format(messages.arguments.comparisonAsBaseline);
  if (document?.document !== BASELINE_DOCUMENT) return format(messages.arguments.wrongDocument, JSON.stringify(document?.document), BASELINE_DOCUMENT);
  if (!document.sources || typeof document.sources !== "object") return messages.arguments.missingSources;
  const broken = Object.entries(document.sources).find(([, entry]) => typeof entry?.state?.kind !== "string" || !entry.operations || typeof entry.operations !== "object");
  if (broken) return format(messages.arguments.invalidState, broken[0]);
  return null;
}

export function previousBaseline(file) {
  const resolved = path.resolve(file);
  const document = readJson(resolved);
  const problem = baselineProblem(document);
  if (problem) throw new Error(format(messages.arguments.invalidBaseline, resolved, problem));
  return { document, file: resolved };
}

export function acceptedDropSources(config, ids = []) {
  return new Set(unique(ids, optionLabel("accept-drop")).map((id) => sourceById(config, id).id));
}
