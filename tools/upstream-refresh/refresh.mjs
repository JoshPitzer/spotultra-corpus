#!/usr/bin/env node
import { main } from "./lib/cli.mjs";

main(process.argv.slice(2)).catch((error) => {
  process.stderr.write(`upstream-refresh: ${error.message}\n`);
  process.exit(1);
});
