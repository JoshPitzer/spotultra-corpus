import { loadConfig } from "../../src/config.mjs";

export const config = loadConfig();

export function options(fixture, extra = {}) {
  return { corpus: fixture.corpus, docs: null, reference: null, operations: null, out: null, detail: true, ...extra };
}
