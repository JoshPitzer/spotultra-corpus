import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { editJson, editText, sourceSpec, writeFile } from "./support/fixture-corpus.mjs";
import { checkFixture } from "./support/run-check.mjs";

const cite = (file, citation) => (root) => editText(root, file, (text) => `${text}See \`${citation}\`.\n`);

describe("citations check", () => {
  it("passes when every cited tools/sources path exists", () => {
    assert.deepEqual(checkFixture("citations"), []);
  });

  it("passes when a cited folder ends in /", () => {
    assert.deepEqual(checkFixture("citations", cite("fabric/1/evidence.md", "tools/sources/authoring/demo/actions/")), []);
  });

  it("reports a cited file or folder that does not exist", () => {
    const failures = checkFixture("citations", (root) => {
      cite("power-bi/1/evidence.md", "tools/sources/authoring/06/run/")(root);
      editJson(root, "fabric/2/execution-identity.json", (document) => ({
        ...document,
        authority: [{ source: "tools/sources/authoring/demo/actions/gone.json", statement: "x" }],
      }));
    });
    assert.deepEqual(failures, [
      { code: "citation_missing", file: "fabric/2/execution-identity.json", message: "tools/sources/authoring/demo/actions/gone.json does not exist" },
      { code: "citation_missing", file: "power-bi/1/evidence.md", message: "tools/sources/authoring/06/run/ does not exist" },
    ]);
  });

  it("reports a citation ending in / that names a file", () => {
    const failures = checkFixture("citations", cite("fabric/1/evidence.md", `${sourceSpec}/`));
    assert.deepEqual(failures, [{ code: "citation_missing", file: "fabric/1/evidence.md", message: `${sourceSpec}/ does not exist` }]);
  });

  it("reports a citation into a git-ignored local folder even when the files exist locally", () => {
    const failures = checkFixture("citations", (root) => {
      writeFile(root, "tools/sources/live-tests/06/run.json", "{}\n");
      cite("onelake/2/evidence.md", "tools/sources/live-tests/06/run.json")(root);
      cite("onelake/2/use-cases.md", "tools/sources/live-tests/")(root);
    });
    assert.deepEqual(failures, [
      { code: "citation_missing", file: "onelake/2/evidence.md", message: "tools/sources/live-tests/06/run.json does not exist" },
      { code: "citation_missing", file: "onelake/2/use-cases.md", message: "tools/sources/live-tests/ does not exist" },
    ]);
  });

  it("requires the exact case of every path segment", () => {
    const failures = checkFixture("citations", (root) =>
      editText(root, "onelake/1/evidence.md", (text) => text.replace(sourceSpec, sourceSpec.replace("demo.json", "Demo.json"))),
    );
    assert.equal(failures.length, 1);
  });
});
