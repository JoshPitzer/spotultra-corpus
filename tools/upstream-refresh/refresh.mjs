#!/usr/bin/env node
import { main } from "./lib/cli.mjs";
import { format, messages } from "./lib/config/text.mjs";

main(process.argv.slice(2)).catch((error) => {
  process.stderr.write(format(messages.cli.failure, error.message));
  process.exit(1);
});
