import { CONFIG } from "./settings.mjs";
import { fitsContract } from "./value-fit.mjs";

const { samples, binary_root: binaryRoot } = CONFIG.forms;

function elementOf(descriptor) {
  return descriptor.type === "array" ? elementOf(descriptor.items ?? {}) : descriptor;
}

function formProblem(corpus, descriptor, named) {
  if (named === binaryRoot.named) return [];
  if (!Object.hasOwn(samples, named)) return [{ code: "form_sample_missing", detail: named }];
  return fitsContract(corpus, elementOf(descriptor), samples[named]) ? [] : [{ code: "form_sample_refused", detail: { named, sample: samples[named] } }];
}

export function formProblems(corpus, descriptor, record) {
  if (descriptor === undefined) return [];
  return [record.form?.named, ...(record.accepts ?? []).map((accepted) => accepted.form)].filter((named) => named !== undefined).flatMap((named) => formProblem(corpus, descriptor, named));
}
