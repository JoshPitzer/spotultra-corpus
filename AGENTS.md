# Rules for agent sessions

Standing rules for every AI agent session in this repository. [README.md](README.md) says what the corpus is and how the MCP installs it; [CONTRIBUTING.md](CONTRIBUTING.md) says how to add, change, deprecate and retire an operation with the tooling.

## The corpus

- **main is live.** Every commit on `main` is what `corpus update` delivers to every installed MCP. There is no release step to catch a mistake.
- **Derived files are never hand-edited.** Every `operation-contract-value-source.json` and `value-source-rules.json` is written by `node tools/derive-value-sources.mjs --mode build`. To change one, change a ruling in `tools/rulings/value-source-rulings.json` (or the input it is derived from) and rebuild. Everything else in the corpus is a source of record: `tools/update-operations/` writes its mechanical parts, and prose and judgement calls are edited by hand as [CONTRIBUTING.md](CONTRIBUTING.md) describes.
- **Only corpus content goes in `enum/` and the plane folders.** Everything in them ships to users. Notes, scratch files, backups and reports never go there.
- **One kind and one source per input.** Every input has exactly one kind: identity, fixed_values, person, runtime, option, same_record or gap. An identity has exactly one supplier, the list of the collection that owns the resource, never every operation whose response happens to carry a matching field. Nothing is derived by matching one operation's response field names to another's inputs.
- **Fix the class, not the instance.** An operation named in a request is where a defect was seen, not the only place it exists. Every change says how many operations, inputs or records it touched.
- **Rulings need reasons.** A ruling exists only for what the rules cannot derive. Each has an id and a reason taken from corpus evidence, quoted where it binds a value. An unused ruling fails the check.
- **No versioning yet.** This product has never been released. It is the first build, version 1, and it is completed before anything is released. Versioning is not yet implemented: do not add version numbers, schema version bumps, compatibility gates, migration paths, or support for earlier formats. When the rules text changes, record its new digest in the manifest.
- **Prove each new check.** A new check is confirmed by breaking a scratch copy outside the working tree and seeing it fail.
- **Every change to corpus content gets a changelog entry** in [CHANGELOG.md](CHANGELOG.md), in the format its header gives.
- **No legacy references.** Nothing in this repository names any earlier or legacy repository, project, pipeline or release slot.
- **No test-tenant identifiers.** No tenant, workspace, item, user, request or other id from a test tenant appears anywhere. Microsoft's own published example ids and the all-zeros GUID are fine.
- **Raw test output never enters the repository.** Live-test records and dated reports are not published; `tools/sources/live-tests/` and `docs/reports/` are git-ignored and may exist only as local files.

## Checks

Run these from the repository root before every commit; each must pass. CI runs the same set:

```bash
node tools/derive-value-sources.mjs --mode check
node tools/check-corpus/cli.mjs
node tools/card-sources/cli.mjs check
node tools/job-tracking/cli.mjs check
node --test tools/check-corpus/ tools/upstream-refresh/test/ tools/update-operations/test/ tools/card-sources/ tools/derive-tests/ tools/job-tracking/test/
```

## Git

- Start from a clean tree. Commit to the branch of the git worktree that this repository's lead, the session that coordinates its sub-sessions, assigned you; report only to the lead and do not merge or push. The git coordinator merges the branch into `main` and removes the worktree; `main` is pushed to the remote only on the owner's word.
- Make small single-purpose commits. The message says how many operations and files were touched.
- Undo a change on `main` with `git revert`, never by rewriting history.
- Never force-add an ignored path (`git add -f`). Never run `git clean` with `-x` or `-X`: ignored local records live in the tree.

## Maintaining this file

- It holds only standing rules that apply to every session and that an agent would get wrong without being told.
- History goes to CHANGELOG.md and format detail to `docs/`, linked rather than copied. Nothing task- or session-specific goes here.
- A rule is added only with the owner's approval. A changed rule is edited in place; a rule that no longer holds is deleted.
- The file stays within about 60 lines. Adding a rule at the limit means removing or merging another.
