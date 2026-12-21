# Working on the SpotUltra corpus

Read [CONTRIBUTING.md](CONTRIBUTING.md) for how to add, change, deprecate, or retire an operation, [format documentation](docs/formats/) for the corpus layout, and [compatibility guidance](docs/compatibility.md) for consumer requirements.

## Corpus changes

- Regenerate `operation-contract-value-source.json` and `value-source-rules.json` with `node tools/derive-value-sources.mjs --mode build`. Make changes in the source inputs or [value-source rulings](tools/rulings/value-source-rulings.json). Give each ruling a reason grounded in source evidence. When the maintained rules text changes, update its digest in the [derivation manifest](tools/derive-value-sources.manifest.json).
- Give each input one kind and one source. Resolve identities through the list for the collection that owns the resource. Follow the [value-source format](docs/value-source-format.md) when changing these rules.
- Fix shared defects at their source and check every affected operation. When preparing a change for `main`, record the net corpus changes and the number of affected operations, inputs, or files in [CHANGELOG.md](CHANGELOG.md). Development commits on a branch get no CHANGELOG entry, release notes or other release documentation.

## Review and publication

- Keep `enum/` and the plane folders limited to files that ship with the corpus. Keep tenant details, credentials, raw live-test output, and local notes out of Git. Follow the [identifier rules](CONTRIBUTING.md#after-an-update) for examples in corpus content.
- Before a development commit on a branch, run the checks for the tools or files that changed. Run the full [corpus checks](CONTRIBUTING.md#checks) before committing a change meant for `main`. Verify new checks with a deliberately invalid fixture in a scratch directory.
- Installed copies get updates from `main` by default. Follow the [compatibility guidance](docs/compatibility.md) for format changes. Use `git revert` to undo published changes and preserve update history.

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
