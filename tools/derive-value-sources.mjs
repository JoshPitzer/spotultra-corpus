#!/usr/bin/env node

try {
  const { main } = await import("./derive-value-sources/command.mjs");
  main();
} catch (error) {
  process.stderr.write(`${error.stack ?? error}\n`);
  process.exitCode = 2;
}
