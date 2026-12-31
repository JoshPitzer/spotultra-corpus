# Contributing

How to add, change, deprecate and retire a corpus operation, and how to add, test, audit and maintain an item definition. The standing rules in [AGENTS.md](AGENTS.md) apply throughout; the formats are in [docs/formats/](docs/formats/README.md) and [docs/value-source-format.md](docs/value-source-format.md).

Two tools do the mechanical work:

- [tools/upstream-refresh](tools/upstream-refresh/) compares the corpus with Microsoft's published API surface and records a pass ([docs/upstream-refresh.md](docs/upstream-refresh.md)).
- [tools/update-operations](tools/update-operations/README.md) applies a request to the corpus: spec copy, contract, value directory, execution identity, card front matter, index, routing and enums. Its README gives every request field and every refusal; this page gives the procedure.

By hand you write only what no tool can decide: prose cards, item definitions, rulings, the judgements in a request (where a new operation's spec copy goes, its label, which upstream operations to admit), and the changelog.

## Before you start

- Node.js 18 or later. No packages.
- Work from a clean tree. `update-operations apply` refuses to run with any uncommitted change.
- A records folder outside the repository (`<records>` below). Upstream-refresh passes, baselines, findings reports and update requests are records of individual runs and are kept there, never in the repository.
- An upstream cache outside the repository, fetched by `tools/upstream-refresh/refresh.mjs fetch --cache <cache>`, and a snapshot cache of the commits the corpus was last brought to (the `base` of the latest request under `<records>/update-operations/requests/`, or the pass baseline).
- Read the latest pass under `<records>/upstream-refresh/passes/`. Its `comparison.json` classifies every operation; its `decisions.json` holds the judged replacements.

## Add an operation

1. Plan: `node tools/update-operations/update.mjs plan --comparison <pass>/comparison.json --source <source> --cache <cache> --base-cache <snapshot> --out <records>/update-operations/requests/<date>-<name>.json`. Keep the `add` entries you are adding, and the `refresh` entries the same spec files need (see "Change an operation").
2. Decide each `add` entry's `spec` (the `tools/sources/authoring/{family}/actions/{file}.json` it belongs in, with `{family}` and `{file}` in lower-case letters, digits and hyphens; a new file is created) and `label` (its `x-spotultra-operation`, unique within that file). The capability in the cards becomes `{family}/{file}/{label}`.
3. Apply: `node tools/update-operations/update.mjs apply --request <request> --cache <cache> --base-cache <snapshot>`. Pass `--base-cache` exactly when the request has a `base`, that is, when it was planned with one; apply refuses it otherwise, and refuses to run without it for a request that has one.
4. Write the five scaffolded cards of each new operation (`evidence.md` is generated). Follow [docs/formats/cards.md](docs/formats/cards.md) and the existing cards of neighbouring operations. `node tools/update-operations/update.mjs pending` must list nothing before you commit.

   Sourcing rule for every card you write or edit (in full under [Sources and quotation](docs/formats/cards.md#sources-and-quotation)):
   - Quote only the operation's spec copy (MIT) or the Fabric documentation repository at its pinned commit (CC BY 4.0), and name the source. In `evidence.md`, a spec quotation goes under `` ### `{spec path}` (spec record) `` with its JSON-path locator, and a documentation quotation under its GitHub URL at the pinned commit.
   - Microsoft Learn REST reference pages have no open licence. Link them, but never quote or closely paraphrase them, and do not copy their sample requests or responses: state the facts in your own words.
   - `node tools/card-sources/cli.mjs check` must pass.
5. Rebuild the value-source layer: `node tools/derive-value-sources.mjs --mode build`. Where it reports an input it cannot settle (`gap_not_reviewed`, `condition_resource_missing`), add a ruling to `tools/rulings/value-source-rulings.json` with a reason taken from the source, quoted where it binds a value, and build again.
6. Run the [checks](#checks) for what changed and commit.

An operation whose spec copy you write by hand (no swagger upstream, as for the OneLake table APIs) is added with a `derive` entry instead: write the spec copy with its `x-spotultra-*` keys first, commit it, then apply a request naming the operation, its `spec` and its `provenance` (repository, commit, commit date, file, location, URL of the documentation it was written from). An operation that shares its method and path with others is routed by `conditions`: state them in the entry (`location`, `name`, `operator`, and `value` except for `absent` and `present`), or they are made from its fixed values only, and a sibling's absent parameter is lost.

An upstream operation that cannot be represented without a new key or vocabulary value is not added. List it, with what it would need, in the changelog entry and the pass report; a format change goes through [docs/compatibility.md](docs/compatibility.md) first.

## Change an operation

1. Plan as above; keep the `refresh` entries. A refresh merges three versions of the spec copy: the snapshot upstream (base), the corpus copy, and the current upstream. Only Microsoft's change since the snapshot is applied; corpus edits are kept.
2. Apply. It writes nothing when it reports any of the following; resolve each, then apply again:
   - `conflicts`: the corpus and upstream changed the same value. Edit the spec copy or contract by hand and commit.
   - `untouchedChanges` naming a `spec` and its `differences`: a shared definition in that spec copy would change an operation the request does not name. Add that operation's `refresh`, or `pin` it when it must stay as it is (an operation Microsoft no longer publishes, or one being kept as it is).
   - `untouchedChanges` naming an `enum` and the values `added`: an enum the operation shares with a named operation would gain values. Add that operation's `refresh` too, or list it in the request's `affected` to accept the new values for it.
   - `lostAnnotations`: an `x-spotultra-*` annotation that a contract is generated from sits where the new upstream version has nothing to carry it to. Decide where it belongs, move or remove it in the spec copy by hand, and commit.
   - `duplicateOperations`: a spec copy would hold two operations with the same plane and id. Correct the spec copy or the request's `spec` so that each operation is annotated once, and commit.
3. Read the contract diffs. Mark new secret-bearing members with `sensitivity` by hand, as the corpus does for keys and connection strings. Where an applied operation's report lists `lostAnnotations`, those annotations were not carried over; put back by hand any that still apply.
4. Fix the prose of any card the change makes wrong (a removed parameter, a field the card lists, a preview statement). Leave cards that remain true.
5. Build the value-source layer, add rulings where needed, run the [checks](#checks) for what changed and commit.

Re-running a `refresh`, `derive` or `deprecate` request on its own result writes nothing. An `add` entry is refused once its id is in `index.json`.

## Change the generator

A change to how contracts are generated from spec copies (`tools/update-operations/lib/contract/`, `lib/spec/schema.mjs` or the `contract` section of its `config.json`) reaches no existing contract by itself: a refresh compares two contracts built by the same generator.

1. Commit the generator change, with its tests. Note the commit before it.
2. Regenerate: `node tools/update-operations/update.mjs regenerate --since <the commit before the change>`. It writes nothing when it reports `conflicts` (a contract value both edited by hand and changed by the generator); resolve each by hand in the contract, commit, and run it again. A second run writes nothing.
3. Read the contract diffs and the report's `enums` (`added`, `extended`). Mark new secret-bearing members with `sensitivity` as in "Change an operation", preferably by annotating the spec copy so the generator carries it.
4. Where `node tools/check-corpus/cli.mjs` reports a `source-requirements` failure in a contract the merge kept as it was (a hand-made omission), make the contract enforce the requirement, or record the reviewed difference with its reason in `tools/rulings/source-requirement-exceptions.json`.
5. Rebuild the value-source layer, add rulings where needed, run the [checks](#checks) for what changed and commit.

## Deprecate an operation

A deprecated operation stays in the corpus until Microsoft stops publishing it; then it is retired (below).

1. Add a `deprecate` entry to a request: `date` (the retirement date the source states, as a real calendar date `YYYY-MM-DD`, or `null`), `replacedBy` (the plane/ids to use instead; each must be a live operation in `index.json`, and none may be the operation itself; give `{"operation": "<plane>/<id>", "when": "…"}` where several apply in different cases), `basis` (plain sentences in your own words, shown to a client: what the source says and where and when it was read) and `sources`. When there is no replacement, give `"replacedBy": []` with `"noReplacement": true` and a `noReplacementReason`.
2. Apply. The tool writes the `deprecated` marker on the operation's `index.json` entry ([docs/formats/index.md](docs/formats/index.md)), adds `Deprecated: …` to `## Limitations` in `what-it-does.md` and a `## Deprecation` section to `evidence.md`, replacing what an earlier run wrote. When the date changes, change the request and apply again.
3. Correct any other card text that states an outdated date or status.

## Retire an operation

An operation Microsoft no longer publishes is not deleted. It becomes a retired stub: its `index.json` entry carries `retired`, which says when it was removed (where the evidence states a day), the evidence, and the operations replacing it or why none does; its folder keeps the contract and execution identity, and its cards say it is retired. The format is in [docs/formats/index.md](docs/formats/index.md) and [docs/formats/cards.md](docs/formats/cards.md). The `retired` object is a field of the `index.json` entry; no `schema_version` changes.

1. Decide from the pass's `decisions.json` (class `removed`). Every replacement must be a live operation in the corpus: add it first if it is new upstream (see "Add an operation"), and never name a retired operation or the operation itself.
2. Write a request with one `retire` entry per operation: `removed_on` (`null` unless the recorded evidence states the day Microsoft removed it; the day the removal was seen is not one, and belongs in the evidence), `evidence` (plain sentences shown to a client as they are: what Microsoft removed, where and when this was seen), and `replaced_by` (`[{"operation": "<plane>/<id>"}]`, with `when` on an entry where several replacements apply in different cases) or `no_replacement` (`{"reason": "…"}`).
3. Apply: `node tools/update-operations/update.mjs apply --request <request>` (no cache is needed). The tool refuses an entry the marker rules refuse, naming the field; it writes the marker, removes the value directory and value-source file, reduces the cards and pins the operation from now on. A retired operation can then be named only by `retire` (to correct its marker; its cards are left alone).
4. Complete `evidence.md` by hand: the "Last published at" line (the upstream file, location and commit where it was last published, with its URL) and what the spec copy said about the operation's status, in your own words under the sourcing rule. Check the reduced cards read well; keep `search-terms.md`, adding the operation's old name and its method and path if they are missing. `pending` must list nothing.
5. Rebuild the value-source layer. A live operation whose value source named the retired operation (as a source, producer, hand-over, state, result or condition resource) is re-derived without it; where the rules then cannot settle an input, add a ruling with a reason from evidence (for example, that the replacement now supplies it). A ruling only the retired operation used becomes unused and fails the check: remove it or, if the replacement takes the same input in the same sense, move it there. Compare a dump before and after, and explain every difference.
6. Run the [checks](#checks) for what changed and commit. Never reuse a retired operation's id; it stays in the index.

## Add an item definition

An item definition says which files a Fabric item type takes and what they hold ([docs/formats/items.md](docs/formats/items.md)). Microsoft states this in articles, not in the API specifications, and the articles can be incomplete or wrong. So every entry is tested against the service. `items/definition/1/` is the example to follow.

1. **Read the source.** Use the definition article the operation's spec copy links to, where it has one, and any schema it points to. Where there is none, use Microsoft's reference pages, schemas and samples. Follow the [sourcing rule](docs/formats/cards.md#sources-and-quotation): state the facts in your own words, and do not copy the article's text or samples.
2. **Write the entry.** Add the item to `items/index.json`, numbered one above its `last_id`, and raise `last_id`. Write `definition.json` in `items/definition/{n}/`, a file for each described part in its `parts/` folder, and an `evidence.md` that lists every rule under "Not tested". [What an entry holds](docs/formats/items.md#what-an-entry-holds) says what belongs in it.
3. **Have it [audited](#audit-an-item-definition)** before testing, and apply the findings.
4. **[Test it](#test-an-item-definition)**, every rule in it.
5. **Correct the entry from the results.** Where the service and the article differ, the service decides.
6. **Complete `evidence.md`**: the sources, the UTC date of the tests, each result, where the service differs from the source, what was not tested and why, and the decisions made.
7. **Have it audited again**, now against the test results.
8. **Link it.** Run `node tools/derive-value-sources.mjs --mode build`. Read the diff: only the operations of that item type may change, each by `definition_ref`, and by `replaces` where it updates an existing item.
9. **Run the [checks](#checks).** `check-corpus` checks the files, their shapes and every reference, not whether a rule is true.
10. **Look at the plan.** Start the MCP with this repository as its corpus (`--corpus-root <directory>`). It reads a definition once, so restart it after a change. Call `operation_plan` with the type's create and then with its `updateDefinition`; planning sends nothing. The reply's `definitions` must show the entry, with `on_create` only for the create and `on_update` only for the update. A `status` of `unavailable` comes with the reason.

## Test an item definition

Test in a development workspace used for nothing else, with invented data. Agree with its owner first on what may be used and what may be deleted.

- Never send real data, a credential or the name of a real person. Create or change nothing outside the test workspace, share nothing, and only read from an existing connection or source.
- Create only what the current test needs, and delete it when no later test needs it.
- Change one thing in each test, so that a result has one cause.
- After each create or update, read back what the service stored. Fabric often reports success for a file or setting it ignored.
- A stored definition is no proof that it works. Run the item, query it, or open it in the portal, and check the data it gives. Reload the page first.
- When an accepted definition does not work, build the smallest working item in the portal, read its definition, and compare it with the entry. This settles what the article leaves open or has wrong.
- Run few jobs at a time. A refusal for capacity or throttling, such as `CapacityLimitExceeded` or status 429, is never a result: wait, and repeat the test.
- Read the error of every refusal, and follow a long-running operation to its end.
- Keep a log outside the repository of what each test sent and what Fabric answered. The second audit reads it.

Cover what is accepted and what is refused:

- a create written from the entry alone, with only the needed settings, then a run where the item can run, checking what it produced and not only its status;
- a case as people use it, with several of whatever the type can hold several of;
- each allowed value, and a value outside the list;
- each part and each required member left out, one at a time, and each file name rule broken;
- the definition with `definition.format` left out, and with each value Microsoft names, on the create and on the update, since a refusal on one says nothing about the other. Use a free name: Fabric can check the name before the format;
- a display name with a space;
- an update that leaves settings and parts out, and one that adds to what is there.

Write a rule where the client writes the value it is about, and as what to send, so that the first request is right. A refusal that explains the mistake comes a turn too late.

A result about an operation, and not about the definition, belongs to that operation: a refused format or value is a `service_refusals` ruling in `tools/rulings/value-source-rulings.json`, and a missing requirement, a wrong form or a reply the contract rejects is corrected in the contract's inputs. Record each in the operation's `evidence.md`. Make these changes together after the tests: a running MCP refuses an operation whose contract has changed until it is restarted.

A rule that needs something you do not have, such as an external account, a connection or another region, stays under "Not tested" with exactly what it needs. If the service refuses the whole item type, record the request and the refusal, and leave every rule there.

Stop every run, stream, mirror and schedule you started, and leave no test item behind. The log and the read-back definitions are what the second audit needs; an item can be made again.

## Audit an item definition

The auditor did not write the entry and, for the audit after testing, did not test it. A subagent can do it. The auditor changes nothing and reports each finding with the file, the member, the exact correction and the evidence.

**Before testing**

1. From `definition.json` and `parts/` alone, before opening `evidence.md` or a source, write a complete create request and an update. Mark every guess.
2. Read every page in `definition_sources` in full and compare rule by rule. Report what is:
   - **missing**: without it a request or a run would fail, data would be lost, or the client would have to go back to the article;
   - **wrong**: it differs from the source;
   - **not needed**: it could go without harm.
3. Name the doubts that only a test can settle.
4. Check that `evidence.md` claims no result and records every gap and contradiction you met.

**After testing**

1. Every result in `evidence.md` is in the test log. Every rule in the entry has a result or is under "Not tested".
2. Everything under "Not tested" needs something outside the test workspace. Inconvenience is not a reason.
3. Nothing in the entry or `evidence.md` names a workspace, tenant or person, or holds an ID from the tenant, raw output or text copied from Microsoft.
4. Nothing can still be cut or said shorter without a request failing.
5. Every page that gave a fact is in `definition_sources` and linked in `evidence.md`.
6. The files follow [docs/formats/items.md](docs/formats/items.md).

**Across all entries**, after adding entries and on each upstream pass:

1. No item type is missing. After a build, this lists the operations that take a definition and are linked to no entry:

   ```bash
   grep -l '"member": "body:definition\.parts' fabric/*/operation-contract/operation-contract-value-source.json | xargs grep -L '"definition_ref"'
   ```

   The operations on `/items`, which take any type, always stay in the list, and so do those of an item type under `retired`.
2. All entries use the format alike: the same kind of fact stands in the same key and is worded the same way.

**Findings.** Whoever maintains the entry checks each finding against its evidence before applying it. Note a rejected finding in the audit's record, with the reason. A rule changed after its test is tested again.

**An entry is complete** when both audits have no open finding, every rule has a result or stands under "Not tested" with what it needs, the checks pass and the plan shows it.

## Maintain an item definition

Look at an entry again when:

- **an upstream pass is made.** `tools/upstream-refresh` lists the pages in `definition_sources` that [changed, are missing or need a person](docs/upstream-refresh.md#pages-behind-the-item-definitions). Read each listed page again. If nothing that matters changed, only update `read_on`.
- **an operation of the type changes**: its `definition` input, or the values of its `definition.format`. Where the contract lists the formats, `check-corpus` reports a part whose format is no longer allowed, but not a new format.
- **a type or a definition operation is added.** Find a type without an entry with the command under [Audit an item definition](#audit-an-item-definition), and add one.
- **a request made from the entry fails, or someone reports it wrong.** Repeat the request in a test before changing anything.

To change an entry:

1. [Test](#test-an-item-definition) the difference first, and change the entry from the result. Never change it back to what an article says where `evidence.md` records that the service differs.
2. Test as much as the change touches. For a member, a value or a note: that rule, accepted and refused, and an update that leaves it out. For a new part or format: everything under [Test an item definition](#test-an-item-definition) for that part or format. New wording with the same meaning needs no test.
3. Add only what a client would otherwise get wrong, and remove what the change makes unneeded.
4. Update `evidence.md`. Give the new result its date. Move a rule out of "Not tested" once it has a result, and replace a result that a newer test contradicts. Keep the other results and the decisions.
5. Have a new or changed rule [audited](#audit-an-item-definition), before and after its test. A new part or format gets both audits in full. New wording or a new `read_on` needs none.
6. Follow steps 8 to 10 of [Add an item definition](#add-an-item-definition). The build changes operations only when `items/index.json` gained or lost an item or a `collection` changed.

When a type's operations are [retired](#retire-an-operation), the build fails with `item_definition_unlinked`. If other operations replace them on a new path, change the item's `collection` and test the entry against them. If nothing replaces them, delete its folder and move the item from `items` to `retired` in `items/index.json`, with the reason; its number is never used again.

## CLI operation bindings

When changing [CLI settings or Microsoft error mappings](docs/formats/cli-operation-bindings.md#request-and-response-mappings), review the owning contracts and run the binding check and its focused tests. Keep the [compiled CLI conventions](docs/formats/cli-operation-bindings.md#shared-cli-conventions) in sync with the MCP package.

When a bound operation changes, review [CLI operation bindings](docs/formats/cli-operation-bindings.md) and update the corresponding entry in `cli/exchange/operations.yaml`. Check the role, both workspace variants where present, and each input against its operation contract. Coordinate changes to the set of supported roles or CLI inputs with MCP.

When changing a scheduler contract, review the [Fabric job execution policy](docs/formats/fabric-job-execution.md). The CLI binding checks also validate the policy, its request fields, the two tracking reads and their shared status enum.

For changes to refresh starts, history or model properties, review [Power BI refresh execution](docs/formats/power-bi-refresh-execution.md). The CLI binding checks validate both workspace variants and the history states against their respective refresh contracts.

## Operation permissions

After changing a source description, execution identity, request shape or inventory, run `node tools/permissions/cli.mjs build`. Review the [delegated scope requirements](docs/formats/operation-permissions.md) and update a source-backed ruling when the generator flags an exception.

## Checks

Before a development commit on a branch, run the checks for the tools or files that changed. Before committing a change meant for `main`, run them all:

```bash
node tools/derive-value-sources.mjs --mode check
node --test tools/derive-tests/
node tools/check-corpus/cli.mjs
node --test tools/check-corpus/
node --test tools/upstream-refresh/test/
node --test tools/update-operations/test/
node tools/card-sources/cli.mjs check
node --test tools/card-sources/
node tools/update-operations/update.mjs pending
node tools/cli-bindings/cli.mjs
node --test tools/cli-bindings/test/
node tools/permissions/cli.mjs check
node --test tools/permissions/test/
node tools/job-tracking/cli.mjs check
node --test tools/job-tracking/test/
node tools/query-bindings/cli.mjs
node --test tools/query-bindings/test/
node tools/npm-package/cli.mjs
node --test tools/npm-package/test/
```

`npm-package` checks [package.json](package.json): the name, the version, that `files` lists exactly the content installed copies need, including every plane in `index.json`, and that the package depends on nothing.

`job-tracking check` covers every success answer. It fails when a rule no longer holds against the contracts (a status read that is not a GET or HEAD, a handle, state, header or continuation input that is gone, an upstream long-running flag), when a spec copy's `x-spotultra-tracking` or a contract's lifecycle for a status differs from what the rules give, and when an answer that can say work remains has neither a rule nor a reviewed exception: every `202`, and every `200` or `201` of a write that carries a header in the tool's `signals.headers` or a state member whose values include one of its `signals.pendingValues`. A read is not flagged for its state: reporting it is the read's work. It also fails when a spec copy answers a success status that its contract lacks (run `regenerate`), when a state value of a member with no enum is not stated in its rule's `evidence`, when a `fabric_core_lro` answer's spec copy is not marked long-running, and when an `accepted_with_reconciliation_read` answer has no rule and does not agree with its spec copy's `x-spotultra-reconciliation-reads` (the Fabric job reads; each read is checked as a rule's read is, and each binding must come from an input the producer takes, a member or header its answer returns, or the `Location`, at the place the `Location` template gives it). A rule's state sets may not share a value, must name a success, may leave pending empty only when the read's own `202` is the pending answer, may not count a configured pending or failure word the other way, and must classify every value of the state member's enum or name it in `undecided`. A state that ends the job but does not decide the request belongs in `ended_values`, which reaches the contract and may not be empty; `undecided` stays in the rule and is for a state that says nothing. A `complete` exception settles only a `terminal` answer. Settle a flagged answer in `tools/rulings/job-tracking-rulings.json`: a rule with its `statuses` and either a `read` (same-job status or the readiness of the resource the answer names, with `handle`, `completion`, and where they apply `initial`, `match` and `result`) or a `continuation` (a further request of the same operation); or an exception naming each answer it settles (`operation`, `status`, and `signals`: what the answer carried when it was reviewed, its signal headers and state members and any possible handle, a body `id`, a `Location` or a header naming an operation; an answer that gains or loses one goes back to review) with its disposition: `resource` (the member is a property of a resource, not a job), `history`, `complete` (the answer is the finished work), `other_action` (the signal belongs to another action of a shared response) or `review` (not yet settled; the check lists it under `unresolved` without failing). Evidence and reasons follow the card rule on Microsoft Learn reference pages: link them and state the fact in your own words; `card-sources check` (`ruling-quotes`) fails a quote beside such a link. Then `node tools/job-tracking/cli.mjs build` writes the annotations, and `update.mjs regenerate` or a refresh carries them into the contracts.

Do not weaken a check to make it pass. When the corpus legitimately grows, update the counts that [docs/formats/](docs/formats/README.md) states.

## After an update

- Leave [CHANGELOG.md](CHANGELOG.md) alone on a development branch. It is updated once, when [preparing a merge into `main`](#before-you-push).
- Record a new upstream-refresh pass and baseline (see [docs/upstream-refresh.md](docs/upstream-refresh.md)), so the next comparison starts from the updated corpus.
- When you draw on a new upstream or a new pinned commit, update [NOTICE](NOTICE).
- No GUID may enter corpus content unless it is on the allowlist in `tools/check-corpus/config.json`, which holds only publicly documented Microsoft sample ids.

## Before you push

A push does not reach users; [publishing a version](#publish-a-version) does. Complete every item before opening a pull request for `main`.

1. **Review the diff.** Run `git status` and `git diff --staged`, and stage only the files the change needs. `enum/`, `items/` and the plane folders hold only files that ship with the corpus. A new folder or file that installed copies need also goes in the `files` list of [package.json](package.json). Leave out tenant details, credentials, raw live-test output, local notes and dated reports, and follow the [identifier rules](#after-an-update).
2. **Run every command in [Checks](#checks).** All must pass, and `update.mjs pending` must list nothing.
3. **Record the change.** Add a [CHANGELOG.md](CHANGELOG.md) entry, in the format its header gives, for the net change the merge brings, with the number of operations, inputs or files affected. Leave out intermediate steps and reverts. Update [NOTICE](NOTICE) for a new upstream or pinned commit.
4. **Check consumers.** Follow the [compatibility guidance](docs/compatibility.md) for any format change. The CLI reads the files under `cli/` from the installed corpus, so a change to them reaches it with the next corpus version. Check it with the CLI's tests before publishing.
5. **Push and confirm.** Push the branch once, open the pull request and confirm that its checks passed with `gh pr checks <number>`. They run on the pull request only: the ruleset requires the branch to be up to date with `main`, so the merge holds the files they tested. When a release is planned, set its version in the same pull request. Undo a pushed change with `git revert`, never by rewriting history. If push protection blocks the push, remove the secret from the commit and rotate it through its issuer.

## Publish a version

Users get the corpus from the npm package `spotultra-corpus`. Its version is the `version` in [package.json](package.json), and it is the corpus's own: it moves only when the corpus changes, and it neither names nor depends on a version of the MCP or the CLI. Raise the minor version for a release with [shape changes](docs/compatibility.md#shape-changes) and the patch version for any other. A published version is never replaced; a correction gets a new one.

Each publication needs the maintainer's approval. The examples use `0.1.0`.

1. **Set the version.** Set `version` in `package.json`, add it to the heading of the newest [CHANGELOG.md](CHANGELOG.md) entry, and complete [Before you push](#before-you-push).
2. **Build.** Run the workflow on that commit with `publish` unselected. It checks, packs and signs the package:

   ```sh
   gh workflow run publish-npm.yml --ref main
   gh run watch <run-id>
   ```

3. **Review the package.** This archive is the exact file that will be published.

   ```sh
   gh run download <run-id> --name npm-release --dir release
   gh run download <run-id> --name release-provenance --dir release
   tar -tzf release/spotultra-corpus-0.1.0.tgz
   ```

4. **Create the release** on the commit the run built, with the changelog entries as its notes:

   ```sh
   gh release create v0.1.0 --target <commit> --prerelease --title "SpotUltra corpus 0.1.0" --notes-file <notes.md> \
     release/spotultra-corpus-0.1.0.tgz release/provenance.intoto.jsonl
   ```

5. **Publish.** The first version is [published by hand](#publish-the-first-version). For every later one, run the workflow with `publish` selected. The job waits until the maintainer approves it on the run's page. It then checks that the tag names the package version and that the archive was built and signed from the tagged commit, and publishes that archive under `latest`:

   ```sh
   gh workflow run publish-npm.yml --ref main -f release_tag=v0.1.0 -f publish=true
   ```

6. **Confirm** that `npm view spotultra-corpus version` reports the new version.

Publishing uses npm's trusted publisher for this repository, the workflow `publish-npm.yml` and the GitHub environment `npm`, with no long-lived token. When a release of the MCP needs a corpus change, publish the corpus first.

### Publish the first version

npm sets up a trusted publisher only for a package that already exists, so the maintainer publishes `0.1.0` by hand. Follow the steps above, with these in place of step 5:

1. **Verify the release archive**, where `<commit>` is the full SHA of the commit the run built:

   ```sh
   gh release download v0.1.0 --repo JoshPitzer/spotultra-corpus --dir reviewed
   gh attestation verify reviewed/spotultra-corpus-0.1.0.tgz --bundle reviewed/provenance.intoto.jsonl \
     --repo JoshPitzer/spotultra-corpus \
     --signer-workflow JoshPitzer/spotultra-corpus/.github/workflows/publish-npm.yml \
     --source-ref refs/heads/main --source-digest <commit> --deny-self-hosted-runners
   ```

2. **Publish that archive** from an npm account with two-factor authentication:

   ```sh
   npm login
   npm publish ./reviewed/spotultra-corpus-0.1.0.tgz --access public --tag latest --ignore-scripts
   ```

3. **Add the trusted publisher** when the release of the second version is ready to publish, because npm drops one that has not published within 2 days. In the package's settings on npmjs.com, choose GitHub Actions and enter the user `JoshPitzer`, the repository `spotultra-corpus`, the workflow `publish-npm.yml` and the environment `npm`, and allow `npm publish`.
