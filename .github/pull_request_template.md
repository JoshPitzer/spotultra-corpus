## Summary

<!-- What this change does and why. Name the operations, inputs or files affected. -->

## Kind of change

- [ ] Add operations
- [ ] Change operations (refresh)
- [ ] Deprecate or retire operations
- [ ] Generator or tooling change
- [ ] Cards or docs only
- [ ] CLI resources (`cli/`)
- [ ] Format change (see [docs/compatibility.md](https://github.com/JoshPitzer/spotultra-corpus/blob/main/docs/compatibility.md))

## Checklist

See [CONTRIBUTING.md](https://github.com/JoshPitzer/spotultra-corpus/blob/main/CONTRIBUTING.md) for the full procedure.

- [ ] Every command in [Checks](https://github.com/JoshPitzer/spotultra-corpus/blob/main/CONTRIBUTING.md#checks) passes, and `node tools/update-operations/update.mjs pending` lists nothing.
- [ ] `operation-contract-value-source.json` and `value-source-rules.json` were regenerated with `node tools/derive-value-sources.mjs --mode build`, and each new ruling has a reason grounded in source evidence.
- [ ] Cards quote only MIT spec copies or CC BY 4.0 Fabric docs at a pinned commit; Microsoft Learn reference pages are linked, not quoted. `node tools/card-sources/cli.mjs check` passes.
- [ ] [CHANGELOG.md](https://github.com/JoshPitzer/spotultra-corpus/blob/main/CHANGELOG.md) records the net corpus changes and the number of operations, inputs or files affected (changes meant for `main`).
- [ ] [NOTICE](https://github.com/JoshPitzer/spotultra-corpus/blob/main/NOTICE) is updated for any new upstream or pinned commit.
- [ ] No tenant details, credentials, raw live-test output, local notes, or GUIDs outside the allowlist.
- [ ] `enum/`, `items/` and the plane folders contain only files that ship with the corpus.
- [ ] For changes under `cli/`: the CLI's `release-corpus.json` pin needs moving before its next release.
