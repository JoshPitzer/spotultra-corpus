import { cpSync, mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { SCRIPT } from "./fixture.mjs";

export function generatorFixture(t) {
  const directory = mkdtempSync(path.join(os.tmpdir(), "derive-tests-script-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const file = (...parts) => path.join(directory, ...parts);
  for (const name of ["derive-value-sources", "derive-value-sources.mjs", "derive-value-sources.config.json", "derive-value-sources.manifest.json", "shared/corpus-layout/config.json", "shared/swagger/config.json", "shared/template.mjs", "job-tracking/config.json", "update-operations/config.json", "upstream-refresh/config.json", "upstream-refresh/lib/config/release.mjs"]) {
    cpSync(path.join(path.dirname(SCRIPT), name), file(name), { recursive: true });
  }
  return { file, script: file("derive-value-sources.mjs"), configFile: file("derive-value-sources.config.json") };
}
