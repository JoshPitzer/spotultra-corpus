import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { verifyPublicationPaths } from "./publication-paths.mjs";
import { parseArguments } from "./arguments.mjs";
import { loadCorpus } from "./corpus.mjs";
import { derive } from "./derive.mjs";
import { serialize, verifyOutputPath, writeAll } from "./files.mjs";
import { loadManifest } from "./manifest.mjs";
import { reviewDigests } from "./omissions.mjs";
import { RULES } from "./rules.mjs";
import { loadRulings } from "./rulings.mjs";
import { CONFIG, MANIFEST_FILE, publishedRulesName } from "./settings.mjs";
import { loadSourceSpecs } from "./source-specs.mjs";
import { summarize } from "./summary.mjs";
import { check } from "./validation.mjs";

export function main() {
  const args = parseArguments(process.argv.slice(2));
  const manifest = loadManifest(MANIFEST_FILE);
  const rulesName = publishedRulesName(manifest);
  const corpus = loadCorpus(args.corpus);
  verifyPublicationPaths(args, corpus, rulesName);
  const rulings = loadRulings(args.rulings, manifest.vocabularies.kind);
  const documents = derive(corpus, rulings, loadSourceSpecs(args.sources, corpus), rulesName);
  const failures = check(corpus, rulings, documents, manifest);

  if (args.mode === CONFIG.cli.modes.report) {
    process.stdout.write(serialize({ ...summarize(documents, rulings), failures: failures.length, failure_sample: failures.slice(0, CONFIG.failure_samples.report) }));
    return;
  }
  if (args.mode === CONFIG.cli.modes.digests) {
    process.stdout.write(serialize(reviewDigests(rulings)));
    return;
  }
  if (args.mode === CONFIG.cli.modes.dump) {
    writeFileSync(args.out, serialize(Object.fromEntries(documents)));
    process.stdout.write(serialize({ dumped: documents.size, failures: failures.length }));
    if (failures.length) process.exitCode = 1;
    return;
  }
  if (args.mode === CONFIG.cli.modes.build) {
    if (failures.length) {
      process.stdout.write(serialize({ written: 0, failures: failures.length, detail: failures.slice(0, CONFIG.failure_samples.detail) }));
      process.exitCode = 1;
      return;
    }
    const changes = [];
    const stage = (file, bytes) => {
      verifyOutputPath(args.corpus, file);
      const before = existsSync(file) ? readFileSync(file, "utf8") : undefined;
      if (before !== bytes) changes.push({ file, bytes, before });
    };
    stage(path.join(args.corpus, rulesName), serialize(RULES));
    for (const [key, document] of documents) stage(corpus.operations.get(key).outputFile, serialize(document));
    writeAll(changes);
    process.stdout.write(serialize({ operations: documents.size, written: changes.length, failures: 0 }));
    return;
  }
  const rulesFile = path.join(args.corpus, rulesName);
  if (!existsSync(rulesFile) || readFileSync(rulesFile, "utf8") !== serialize(RULES)) {
    failures.push({ op: null, member: null, code: "rules_file_stale" });
  }
  for (const [key, document] of documents) {
    const file = corpus.operations.get(key).outputFile;
    if (!existsSync(file)) failures.push({ op: key, member: null, code: "file_missing" });
    else if (readFileSync(file, "utf8") !== serialize(document)) failures.push({ op: key, member: null, code: "file_stale" });
  }
  process.stdout.write(serialize({ operations: documents.size, failures: failures.length, detail: failures.slice(0, CONFIG.failure_samples.detail) }));
  if (failures.length) process.exitCode = 1;
}
