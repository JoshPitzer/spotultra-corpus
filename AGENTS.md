# Working on the SpotUltra corpus

Read [CONTRIBUTING.md](CONTRIBUTING.md) for how to add, change, deprecate, or retire an operation, [format documentation](docs/formats/) for the corpus layout, and [compatibility guidance](docs/compatibility.md) for consumer requirements.

## Corpus changes

- Regenerate `operation-contract-value-source.json` and `value-source-rules.json` with `node tools/derive-value-sources.mjs --mode build`. Make changes in the source inputs or [value-source rulings](tools/rulings/value-source-rulings.json). Give each ruling a reason grounded in source evidence. When the maintained rules text changes, update its digest in the [derivation manifest](tools/derive-value-sources.manifest.json).
- Give each input one kind and one source. Resolve identities through the list for the collection that owns the resource. Follow the [value-source format](docs/value-source-format.md) when changing these rules.
- Fix shared defects at their source and check every affected operation. Record corpus changes and the number of affected operations, inputs, or files in [CHANGELOG.md](CHANGELOG.md).

## Review and publication

- Keep `enum/` and the plane folders limited to files that ship with the corpus. Keep tenant details, credentials, raw live-test output, and local notes out of Git. Follow the [identifier rules](CONTRIBUTING.md#after-an-update) for examples in corpus content.
- Run the [corpus checks](CONTRIBUTING.md#checks) before each commit. Verify new checks with a deliberately invalid fixture in a scratch directory.
- Installed copies get updates from `main` by default. Follow the [compatibility guidance](docs/compatibility.md) for format changes. Use `git revert` to undo published changes and preserve update history.
