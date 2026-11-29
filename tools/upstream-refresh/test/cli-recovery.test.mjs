import assert from "node:assert/strict";
import test from "node:test";
import { cli } from "../lib/config/commands.mjs";
import { withTemporary } from "./helpers.mjs";

test("the active compare command directs a user with an empty cache to the active fetch command", async (t) => {
  const names = [cli.commands.fetch, cli.commands.compare, cli.options.cache];
  const original = names.map((entry) => entry.name);
  t.after(() => names.forEach((entry, index) => { entry.name = original[index]; }));
  cli.commands.fetch.name = "download";
  cli.commands.compare.name = "inspect";
  cli.options.cache.name = "shelf";
  const { main } = await import("../lib/cli.mjs");
  let help = "";
  await main(["--help"], (text) => { help += text; });
  assert.match(help, /download\s+--shelf/);
  assert.match(help, /inspect\s+--shelf/);
  await withTemporary(async (cache) => {
    await assert.rejects(main(["inspect", "--shelf", cache]), /run the download command first/);
  });
});
