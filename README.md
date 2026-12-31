# SpotUltra corpus

**The reference behind SpotUltra: more than 1,200 Microsoft Fabric, Power BI and OneLake REST operations, described so an AI assistant can find, plan and call them correctly.**

When you ask your assistant to do something in your tenant that Microsoft's own MCP tools don't cover, such as refreshing every semantic model in a workspace, granting workspace access by email address or exporting a report to PDF, [SpotUltra MCP](https://github.com/JoshPitzer/spotultra-mcp) finds the operation here. The corpus tells the MCP what each operation does, which inputs it needs, where each input's value comes from and who is allowed to call it. With that, the MCP can turn the names you use into IDs, chain several operations into one plan and check each request before it is sent.

The corpus also holds the files [SpotUltra CLI](https://github.com/JoshPitzer/spotultra-cli) reads from it: the profiler's source files and notebook, the report templates, and the names and settings the CLI shares with the MCP.

> **Install SpotUltra MCP, not this package.** The corpus is a set of reference files and does nothing on its own. [SpotUltra MCP](https://github.com/JoshPitzer/spotultra-mcp) (npm `spotultra-mcp`) downloads it to the right place during setup, so `npm install spotultra-corpus` is never needed. The guided setup at [Try SpotUltra](https://www.spotultra.com/try-now/) installs everything in the right order.

This page is for people who want to know what's inside or to contribute.

Part of the SpotUltra family: [MCP](https://github.com/JoshPitzer/spotultra-mcp) · [CLI](https://github.com/JoshPitzer/spotultra-cli) · **Corpus** (this repository)

## What it gives your assistant

- **Operations it can find in plain words.** Every operation has short written cards: what it does, when to use it, use cases, search terms, how it differs from similar operations, and the evidence behind those statements. Your assistant searches for "export a report to PDF", not for an endpoint path.
- **Inputs it can fill without guessing.** For every input, the corpus records where its value comes from, for example which list operation returns a workspace or item ID. That is what lets the MCP plan a multi-step job backward from its goal, look up what you named and carry values from step to step.
- **Exact contracts.** Each operation's request and response contract is derived from Microsoft's published API specifications, with its enums and how to follow its long-running work. The MCP validates requests against the contract and reads every response against it.
- **Who can call what.** Each operation records which kinds of identity Microsoft allows to call it.
- **A record of what Microsoft retired.** When Microsoft withdraws an operation, or the service turns out not to serve one Microsoft publishes, it stays in the corpus, marked retired, with its replacement or the reason there is none. Your assistant is pointed to the replacement instead of calling a dead endpoint.

As of 31 December 2026, the corpus covers 922 Fabric, 290 Power BI and 85 OneLake operations, plus 2 Kusto operations that run KQL queries and management commands, and 3 Microsoft Graph lists that find a user, group or service principal by name. [index.json](index.json) has the current count.

## How it reaches you

- **SpotUltra MCP installs it.** During setup, the MCP installs the npm package `spotultra-corpus` into your `spotultra-data/_operations` folder. The package holds the operation content of this repository, not its tooling or docs.
- **Updates come only when you agree.** Each published version has its own number, and the MCP never updates by itself. About once a week, the MCP status suggests that your assistant check for updates. Your assistant tells you what an update would add, change or retire, and applies it with your agreement. If the new content fails validation, the MCP keeps the copy you already had.
- **The CLI reads it.** SpotUltra CLI is installed after the corpus and the MCP and reads its `cli/` files from the installed corpus.

## How the SpotUltra family fits together

| | What it does | Get it |
| --- | --- | --- |
| **[SpotUltra MCP](https://github.com/JoshPitzer/spotultra-mcp)** | Signs in to Microsoft and runs your assistant's work in Fabric, Power BI and OneLake: discovery, queries, changes, plans and bulk runs. | npm `spotultra-mcp` |
| **[SpotUltra CLI](https://github.com/JoshPitzer/spotultra-cli)** | Builds Power BI semantic models and interactive reports from a business requirement and its source documentation, and deploys them through the MCP. | PyPI `spotultra` |
| **SpotUltra corpus** | The reference behind both: every REST operation the MCP can find, plan and call, plus the CLI's profiler, report templates and shared files. | npm `spotultra-corpus`, installed by the MCP |

To start using SpotUltra, go to [Try SpotUltra](https://www.spotultra.com/try-now/).

## What's inside

```
package.json             the npm package: the corpus's version and the content it ships
index.json               every operation ID by plane, with its source specification, and the retired ones
planning/
  value-source-rules.json  rules applied to every input's value source (derived)
enum/                    the enums the contracts use, and where each is used
items/                   the files each Fabric item type takes as its definition
fabric/ power-bi/ onelake/ kusto/ microsoft-graph/
  {id}/                  one folder per operation: contract, value directory, value sources,
                         execution identity with delegated scopes, and the six written cards
cli/                     the profiler's files, the report templates, and what SpotUltra CLI shares with the MCP
  exchange/operations.yaml  CLI roles, operation IDs and request slot mappings
tools/                   maintenance tooling (not in the package)
docs/                    format and process documentation (not in the package)
```

The value-source files are generated by `tools/derive-value-sources.mjs` and [operation permissions](docs/formats/operation-permissions.md) by `tools/permissions/cli.mjs`. Everything else is maintained here, brought in line with Microsoft's specifications by the tooling, with the written cards and judgement calls edited by hand.

## Contributing

The checks need Node.js 18 or later and no packages. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add, change, deprecate and retire an operation, how to maintain the item definitions and how to publish a version. [AGENTS.md](AGENTS.md) holds the standing rules for anyone changing this repository.

- [Format documentation](docs/formats/README.md), [value-source format](docs/value-source-format.md) and [compatibility with the MCP](docs/compatibility.md)
- [Comparing with Microsoft's current API surface](docs/upstream-refresh.md)
- [Changelog](CHANGELOG.md) · [Security policy](SECURITY.md) · [Privacy policy](PRIVACY.md)

## License

Copyright 2026 Joshua Pitzer. SpotUltra-authored material is licensed under the [Apache License, Version 2.0](LICENSE). The corpus also contains, and is derived from, third-party material such as Microsoft's API specifications and documentation. That material stays under its own terms, which [NOTICE](NOTICE) lists.
