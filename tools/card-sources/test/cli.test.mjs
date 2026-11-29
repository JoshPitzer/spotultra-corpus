import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, it } from "node:test";
import { createFixture } from "./support/fixture.mjs";

const cli = fileURLToPath(new URL("../cli.mjs", import.meta.url));
let fixture;

beforeEach(() => {
  fixture = createFixture();
});

afterEach(() => fixture.remove());

const execute = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });

describe("cli", () => {
  it("prints the same report twice and exits 1 when the check fails", () => {
    const first = execute("check", "--corpus", fixture.corpus);
    const second = execute("check", "--corpus", fixture.corpus);
    assert.equal(first.status, 1);
    assert.equal(first.stdout, second.stdout);
    assert.ok(JSON.parse(first.stdout).failures > 0);
  });

  it("exits 0 for a passing measure and 2 for a usage error", () => {
    assert.equal(execute("measure", "--corpus", fixture.corpus).status, 0);
    const wrong = execute("publish");
    assert.equal(wrong.status, 2);
    assert.match(wrong.stderr, /Usage/);
  });
});
