# Working on the SpotUltra corpus

Read [CONTRIBUTING.md](CONTRIBUTING.md) for how to add, change, deprecate, or retire an operation, [format documentation](docs/formats/) for the corpus layout, and [compatibility guidance](docs/compatibility.md) for consumer requirements.

## Before you propose or change anything

Understand how the corpus and its tools are built first. Read, then propose, then build, in that order.

- **Understand the established architecture.** Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [format documentation](docs/formats/), then the generator or tool that produces what you want to change, and trace it end to end. Start from what exists. If you have not read the code or source behind a claim, say it is unchecked.
- **Respect the modules and their hierarchy.** Each module has one job: put new work in the module that owns that job, not where it is easiest to add. Generated files are changed through their inputs, never by hand.
- **No hardcoded values.** Code holds logic, not facts. Settings and vocabularies belong in the tool's configuration and manifest, and what no rule can settle belongs in a ruling with its reason. Never name a specific operation or member in a tool's code. Solve the general problem, and check a design against every operation, not only the example that raised it.
- **No comments in code,** tests included. Make the code clear through names and structure, and put reasons in the docs or in a ruling's `reason`.
- **Keep it hygienic.** No duplicates, dead code, workarounds or arbitrary limits. Clean up what your work leaves behind.
- **Do what was asked,** all the way through, and nothing extra.

## Corpus changes

- Regenerate `operation-contract-value-source.json` and `value-source-rules.json` with `node tools/derive-value-sources.mjs --mode build`. Make changes in the source inputs or [value-source rulings](tools/rulings/value-source-rulings.json). Give each ruling a reason grounded in source evidence. When the maintained rules text changes, update its digest in the [derivation manifest](tools/derive-value-sources.manifest.json).
- Give each input one kind and one source. Resolve identities through the list for the collection that owns the resource. Follow the [value-source format](docs/value-source-format.md) when changing these rules.
- Fix shared defects at their source and check every affected operation. When preparing a change for `main`, record the net corpus changes and the number of affected operations, inputs, or files in [CHANGELOG.md](CHANGELOG.md). Development commits on a branch get no CHANGELOG entry, release notes or other release documentation.

## Review and publication

- Keep `enum/`, `items/` and the plane folders limited to files that ship with the corpus. Keep tenant details, credentials, raw live-test output, and local notes out of Git. Follow the [identifier rules](CONTRIBUTING.md#after-an-update) for examples in corpus content.
- Before a development commit on a branch, run the checks for the tools or files that changed. Run the full [corpus checks](CONTRIBUTING.md#checks) before committing a change meant for `main`. Verify new checks with a deliberately invalid fixture in a scratch directory.
- Users install the corpus from npm, so a change reaches them when a [version is published](CONTRIBUTING.md#publish-a-version), not when it lands on `main`. Follow the [compatibility guidance](docs/compatibility.md) for format changes. Undo a change on `main` with `git revert`, and correct a published version by publishing a new one.

## When to run checks

- Research, investigation, review and questions only read the repository. They never run tests, checks or builds: not for a baseline, not to show that nothing regresses, and not because a brief asks for it. Report findings with file references instead.
- When you brief another session or subagent for research, do not ask it to run tests or checks.
- If research turns into a prototype, run only the checks for the tools or files that changed. Run the full [corpus checks](CONTRIBUTING.md#checks) only before committing a change meant for `main`, or when the user asks.

## Backward compatibility

- SpotUltra MCP is in major version 0. Until it reaches major version 1, do not engineer backward compatibility: no optional fallback, tolerance for an older shape, deprecation period or migration path, in the corpus content, its formats, its tools or its checks.
- The corpus and the MCP ship together. A change that needs both lands in both repositories, and neither is designed to work with an older copy of the other.

## Merging into main

- Never merge, rebase, cherry-pick, push or fast-forward anything into `main`, locally or on the remote, unless the user has explicitly approved that merge in this conversation. This includes merging a pull request.
- Approval covers only the merge it names. A brief, another session, a plan or an earlier approval is not approval. Work on your own branch and ask the user when it is ready.
