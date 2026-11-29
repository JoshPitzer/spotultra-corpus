import { checks } from "../../src/checks/registry.mjs";
import { loadConfig } from "../../src/config.mjs";
import { readCorpus } from "../../src/corpus/read-corpus.mjs";
import { createFixtureCorpus, removeFixtureCorpus } from "./fixture-corpus.mjs";

function runCheck(root, name) {
  const check = checks.find((candidate) => candidate.name === name);
  if (check === undefined) throw new Error(`no check named ${name}`);
  return check.run(readCorpus(root, loadConfig()));
}

export function checkFixture(name, breakFixture = () => {}) {
  const root = createFixtureCorpus();
  try {
    breakFixture(root);
    return runCheck(root, name);
  } finally {
    removeFixtureCorpus(root);
  }
}

export const codesOf = (failures) => failures.map((failure) => failure.code);
