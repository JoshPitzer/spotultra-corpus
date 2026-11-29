import assert from "node:assert/strict";
import { rmSync, unlinkSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { once } from "node:events";
import path from "node:path";
import { test } from "node:test";
import { verifiedState } from "../lib/cache/verify.mjs";
import { fetchGit } from "../lib/fetch/git.mjs";
import { recordSource } from "../lib/fetch/manifest.mjs";
import { runGit } from "../lib/git.mjs";
import { readSources } from "../lib/upstream/sources.mjs";
import { childServer, git, isolateGit, upstreamRepository } from "./git-fixture.mjs";
import { config, withTemporary } from "./helpers.mjs";

const settings = config.fetch;

function sourceFor(bare, extra = {}) {
  return { id: "specs", plane: "fabric", kind: "git", format: "swagger", match: "path-with-query", repository: bare, ref: "main", location: "https://example.test/{commit}/{file}", files: { glob: "*/swagger.json" }, compare: [], ...extra };
}

async function withUpstream(run) {
  await withTemporary(async (directory) => {
    isolateGit(directory);
    const upstream = upstreamRepository(directory);
    const cache = path.join(directory, "cache");
    await run({ ...upstream, cache, checkout: path.join(cache, "specs") });
  });
}

function fetchInto(cache, source, ref) {
  const state = fetchGit(source, path.join(cache, source.id), ref, settings);
  recordSource(cache, source.id, state);
  return state;
}

test("fetch clones a local repository, pins a ref and records the commit", async () => {
  await withUpstream(({ bare, first, second, cache }) => {
    const source = sourceFor(bare);
    assert.equal(fetchInto(cache, source, "main").commit, second);
    assert.equal(fetchInto(cache, source, "v1").commit, first);
    assert.equal(verifiedState(cache, source, settings).commit, first);
    const { upstreamBySource } = readSources(cache, [source], config);
    assert.deepEqual([...upstreamBySource.get("specs").keys()], ["GET /v1/widgets"]);
  });
});

test("a sparse source checks out only its folders and is verified against the configuration", async () => {
  await withUpstream(({ bare, cache, checkout }) => {
    const source = sourceFor(bare, { sparse: ["widgets"] });
    fetchInto(cache, source, "main");
    assert.deepEqual(git(checkout, ["ls-files", "-t"]).split("\n").filter((line) => line.startsWith("H ")), ["H widgets/swagger.json"]);
    assert.equal(verifiedState(cache, source, settings).ref, "main");
    assert.throws(() => verifiedState(cache, sourceFor(bare, { sparse: ["gadgets"] }), settings), /its sparse checkout is widgets, but config.json asks for gadgets/);
    assert.throws(() => verifiedState(cache, sourceFor(bare), settings), /but config.json asks for a full checkout/);
    fetchInto(cache, sourceFor(bare), "main");
    assert.equal(verifiedState(cache, sourceFor(bare), settings).ref, "main");
  });
});

test("a checkout at another commit than the manifest records is refused", async () => {
  await withUpstream(({ bare, first, second, cache, checkout }) => {
    const source = sourceFor(bare);
    fetchInto(cache, source, "main");
    git(checkout, ["checkout", "-q", "--detach", first]);
    assert.throws(() => verifiedState(cache, source, settings), new RegExp(`is at ${first}, but the manifest records ${second}; fetch again`));
  });
});

test("a deleted, changed or added file in the checkout is refused", async () => {
  await withUpstream(({ bare, cache, checkout }) => {
    const source = sourceFor(bare);
    fetchInto(cache, source, "main");
    unlinkSync(path.join(checkout, "gadgets", "swagger.json"));
    assert.throws(() => verifiedState(cache, source, settings), /working tree differs from the commit in 1 path\(s\):  D gadgets\/swagger.json/);
    fetchInto(cache, source, "main");
    writeFileSync(path.join(checkout, "extra.json"), "{}");
    assert.throws(() => verifiedState(cache, source, settings), /\?\? extra.json/);
    rmSync(path.join(checkout, "extra.json"));
    writeFileSync(path.join(checkout, "widgets", "swagger.json"), "{}");
    assert.throws(() => verifiedState(cache, source, settings), / M widgets\/swagger.json/);
  });
});

test("a clone of another repository is refused by fetch and by compare", async () => {
  await withUpstream(({ bare, cache, checkout }) => {
    fetchInto(cache, sourceFor(bare), "main");
    const elsewhere = sourceFor(`${bare}-moved`);
    assert.throws(() => fetchGit(elsewhere, checkout, "main", settings), /has origin .*upstream\.git, but config.json names .*upstream\.git-moved; remove the directory/);
    assert.throws(() => verifiedState(cache, elsewhere, settings), /the manifest records .*upstream\.git, but config.json names .*-moved; its origin is/);
  });
});

test("a missing checkout or an unfetched source is refused", async () => {
  await withUpstream(({ bare, cache, checkout }) => {
    const source = sourceFor(bare);
    assert.throws(() => verifiedState(cache, source, settings), /has not been fetched/);
    fetchInto(cache, source, "main");
    rmSync(checkout, { recursive: true, force: true });
    assert.throws(() => verifiedState(cache, source, settings), /checkout is missing/);
  });
});

test("a ref is never read as an option", async () => {
  await withUpstream(({ bare, cache }) => {
    assert.throws(() => fetchGit(sourceFor(bare), path.join(cache, "specs"), "--upload-pack=touch", settings), /git fetch .* failed/);
  });
});

test("a git call that hangs is stopped by the timeout", async () => {
  await withTemporary(async (directory) => {
    isolateGit(directory);
    const server = createServer(() => {});
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    try {
      const url = `http://127.0.0.1:${server.address().port}/repo.git`;
      assert.throws(() => runGit(["ls-remote", "--", url], { cwd: directory, timeoutMs: 500 }), /did not finish within 500 ms/);
    } finally {
      server.close();
    }
  });
});

test("a git call that needs credentials fails instead of prompting", async () => {
  await withTemporary(async (directory) => {
    isolateGit(directory);
    const server = await childServer(
      "const s=require('http').createServer((q,r)=>{r.writeHead(401,{'WWW-Authenticate':'Basic realm=x'});r.end()});s.listen(0,'127.0.0.1',()=>console.log(s.address().port))",
    );
    try {
      const url = `http://127.0.0.1:${server.port}/repo.git`;
      assert.throws(() => runGit(["ls-remote", "--", url], { cwd: directory, timeoutMs: 20000 }), /terminal prompts disabled/);
    } finally {
      server.stop();
    }
  });
});
