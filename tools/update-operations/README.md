# update-operations

Brings corpus operations in line with Microsoft's published API surface. Given a request that names operations, it updates every file those operations own, plus the shared files that list them, in one pass:

- the source spec copy under `tools/sources/authoring/`, with its `x-spotultra-*` annotations kept, except `x-spotultra-full-path` and `x-spotultra-base-path`, which are set from the upstream path key and base path, and `x-spotultra-fixed-value` on a query parameter whose value the path key fixes (see "What it generates");
- `operation-contract.json`, `operation-contract-value-directory.json` and `execution-identity.json`;
- the front matter, H1 and `## Operation` line of all six cards, and scaffolds for the cards of a new operation;
- `index.json`, `routing-index.json`, `enum/{n}/enum.json`, `enum/{n}/mapping.json` and `enum/index-enum.md`;
- for a deprecated operation, its `deprecated` marker in `index.json` and its deprecation paragraph and evidence section;
- for a retired operation, its `retired` marker in `index.json`, the removal of its value directory and value source, and its reduced cards.

It never writes the derived value-source layer. After a run, `node tools/derive-value-sources.mjs --mode build` rewrites it. Prose cards, rulings in `tools/rulings/`, and the judgements in a request are written by hand. [CONTRIBUTING.md](../../CONTRIBUTING.md) gives the whole procedure.

It reads upstream sources only through the cache that `tools/upstream-refresh` fetches, and finds the operations to touch from that tool's pass records.

## Running

Node.js 18 or later, with no packages to install. Run from the repository root. `<cache>` is the upstream-refresh cache of the current sources and `<snapshot>` a cache of the commits the corpus was last brought to (see "The three-way refresh"). `<records>` is the records folder outside the repository that holds upstream-refresh passes and update requests.

```bash
node tools/update-operations/update.mjs plan --comparison <records>/upstream-refresh/passes/<date>/comparison.json --source <source id> --cache <cache> --base-cache <snapshot> --out <records>/update-operations/requests/<name>.json
node tools/update-operations/update.mjs apply --request <records>/update-operations/requests/<name>.json --cache <cache> --base-cache <snapshot>
node tools/update-operations/update.mjs allocate --plane fabric --count 3
node tools/update-operations/update.mjs pending
node tools/update-operations/update.mjs regenerate --since <commit>
node --test tools/update-operations/test/
```

- **plan** writes a request for one upstream source. It includes a `refresh` for every operation of the pass whose contract would change, or whose class is in `plan.classes` (`changed`, `deprecated`), and an `add` for every operation the pass lists as new, with the next unused ids. Each `add` carries a suggested `spec` file and `label`; review both before applying. A request is a record of what was asked and is written outside the repository; `--out` inside it is refused. Its `comparison` names the pass file it was planned from.
- **apply** carries out a request. Before anything else it checks the whole request (see "Requests") and stops with every problem it finds, each naming the file, the entry and the field. It refuses to run on a working tree with any uncommitted change (both paths of a rename count), when the cache holds another commit than the request was planned against, and when `--base-cache` is given for a request planned without a base or left out for one planned with it. It writes nothing when any operation has a conflict, when an operation the request does not name would change (through its spec copy or through a shared enum gaining values), when a behaviour-driving annotation would be lost, or when a spec copy would hold two operations with one id. Outside OneLake it stops, writing nothing, when two operations would share a method and path with neither a release flag nor different fixed query values to tell them apart (see "What it generates"). It prints a JSON report and exits 1 when it applied nothing, 2 on an error.
- Every file **apply** writes must resolve, after following symbolic links, inside the repository, outside `.git` and outside every git-ignored folder. Each changed file is first written as a hidden sibling ending in `.update-operations-staged`; only when all are staged are they renamed into place, and a file the run removes is deleted at that point. A failure part way puts back every file already renamed or deleted and removes the staged files and any folder the run created.
- A `$ref` in a spec copy that names no definition of that copy stops the run with the reference named: a shape is never generated from a definition that is not there.
- **allocate** prints the next unused ids of a plane, `--count` of them (a whole number from 1 to `corpus.allocateLimit`). Ids are never reused: the highest id ever used, and the ids listed in `corpus.reservedIds` (`fabric/227`, a number no operation holds that must never be allocated), are skipped.
- **pending** lists every card that still holds the scaffold marker and exits 1 when there is one. A commit must not be made while it lists anything.
- **regenerate** brings a change of the contract generator to every live contract (see "Regenerating after a generator change"). `--since` is the full 40-character commit before the generator change. It refuses a dirty working tree as **apply** does, writes nothing when any operation has a conflict or when an enum a retired operation uses would gain values, prints a JSON report and exits 1 when it applied nothing, 2 on an error.

`--corpus <dir>` points any command at another copy laid out like the repository root, for example a scratch copy outside the working tree. That copy must be a git working tree.

## Requests

A request is a JSON file with `source` and `commit` (the upstream source and the full 40-character commit it was planned against; required when any entry reads upstream), `base` (the snapshot commit, when planned with one), optional `pin` and `affected`, and `operations`. Each operation has `action` (one of the five below), `plane` (a plane folder) and `id` (a string matching `corpus.numericName`). A `spec` is always `tools/sources/authoring/<family>/actions/<name>.json` in lower-case letters, digits and hyphens (`corpus.authoringFile`), and for an operation already in `index.json` it must be the spec copy the index gives. A `label` matches `request.label`.

| action | does | also needs |
| --- | --- | --- |
| `refresh` | Brings an operation in `index.json` to the upstream location and updates its corpus files. | `upstream: {file, pointer}` |
| `add` | Adds a new operation from upstream, scaffolding its cards. The id must be neither in `index.json` nor reserved. | `upstream`, `spec` (the authoring file it goes into), `label` (its `x-spotultra-operation`) |
| `derive` | Updates the corpus files of an operation from its spec copy as it stands, for a spec written or edited by hand. The operation may be in `index.json` or new; a new one's id must not be reserved. | `provenance: {repository, commit, committed, file, pointer, url}` with `committed` an ISO 8601 timestamp; for a new operation `spec`, and `capability` and `identity` (`{execution_identity, authority}`) when they cannot be derived; `conditions` for a OneLake selector, when the fixed query values are not enough to tell its operations apart; for an existing operation whose spec copy was edited by hand, `since`: the full 40-character commit before that edit, whose spec copy the contract was built from |
| `retire` | Turns an operation Microsoft no longer publishes into a retired stub (see "Retiring an operation"). The operation must be in `index.json`. | `removed_on` (`null`, or the date the evidence states Microsoft removed it, `YYYY-MM-DD`), `evidence` (plain sentences, shown to a client as they are: what Microsoft removed, where and when this was seen), and exactly one of `replaced_by` (a non-empty list of `{operation, when?}`, each `operation` a live `<plane>/<id>` in `index.json`) or `no_replacement` (`{reason}`) |
| `deprecate` | Writes the `deprecated` marker on the operation's `index.json` entry, adds the deprecation paragraph to `what-it-does.md` `## Limitations` and a `## Deprecation` section to `evidence.md`, replacing what a previous run wrote (see "Deprecating an operation"). The operation must be in `index.json`. | `date` (the retirement date the source states, a real calendar date `YYYY-MM-DD`, or `null`), `replacedBy` (live operations in `index.json`, not the operation itself, each a plane/id or `{operation, when}`), `basis` (plain sentences in your own words, shown to a client: what the source says, where and when it was read), `sources` (a non-empty list of citations). `replacedBy` may be empty only with `"noReplacement": true` and a non-blank `noReplacementReason`, and the card then says there is no replacement operation. |

An operation may be named once by a `refresh`, `add` or `derive` entry and once by a `deprecate` entry. An operation named by a `retire` entry may be named by no other entry, and a retired operation may be named only by `retire`. Re-running a `refresh`, `derive` or `deprecate` request on its own result writes nothing; an `add` is refused once its id is in `index.json`.

`pin` lists operations that must not change although a shared definition in their spec file does, such as an operation Microsoft no longer publishes. Their operation entry is pointed at copies of the old definitions, named with `authoring.pinSuffix`. A pinned operation must not also be named by a `refresh`, `add` or `derive` entry. Every retired operation (an `index.json` entry carrying `retired`, including those the request retires) is pinned in every request without being listed.

`affected` lists operations the request does not name but accepts as changed because an enum they share with a named operation gains values. Without it, such an enum is reported under `untouchedChanges` and nothing is written.

Requests are kept outside the repository, under `<records>/update-operations/requests/`, as the record of what was asked.

## Deprecating an operation

A `deprecate` entry records that Microsoft still publishes an operation but marks it deprecated; the marker's format is in [docs/formats/index.md](../../docs/formats/index.md).

- **Validation.** Besides the field rules above, a replacement may not be retired, already or by the same request. The marker the entry would write must then pass the rules `tools/check-corpus` applies to `index.json` (`tools/shared/retirement/marker.mjs` with the `deprecation` section of `tools/shared/retirement/config.json`, which `checkConfig` names); a problem names the marker field.
- **Index.** The entry gains `deprecated` after `path` and `last_updated`: `retires_on` (the request's `date`), `evidence` (its `basis`), then `replaced_by` (one `{operation}` per `replacedBy` item, with `when` where the item gives one) or `no_replacement` (`{reason}` from `noReplacementReason`). A later `deprecate` run replaces it. A `refresh`, `add` or `derive` that rewrites the entry keeps it; a `retire` removes it, since an entry carries at most one of `deprecated` and `retired`.
- **Cards.** The `Deprecated:` paragraph under `## Limitations` in `what-it-does.md` names every replacement by plane/id and operation name and gives the date; a `when` is not written there. `evidence.md` gets `## Deprecation`: the basis and the sources as a list.

Nothing removes a marker when Microsoft withdraws a deprecation; edit `index.json` and the cards by hand.

## Retiring an operation

A `retire` entry does the mechanical part of turning an operation into a retired stub; the format is in [docs/formats/index.md](../../docs/formats/index.md) and [docs/formats/cards.md](../../docs/formats/cards.md).

- **Validation.** The entry's `removed_on`, `evidence`, `replaced_by` and `no_replacement` must form a valid marker by the same rules `tools/check-corpus` applies to `index.json` (`tools/shared/retirement/marker.mjs`, with the field names and date form of `retirement` in the shared `tools/shared/retirement/config.json`, which `checkConfig` names). Each problem names its field. A replacement that is the operation itself, is not in `index.json`, is already retired or is retired by the same request is refused.
- **Index.** The entry gains `retired` (`removed_on`, `evidence`, then `replaced_by` or `no_replacement`, as given) and loses `deprecated`, if it had one. `path`, `last_updated` and `generated_at` are unchanged.
- **Files removed.** `operation-contract-value-directory.json` and `operation-contract-value-source.json` (`retirement.removedFiles`). The contract, `execution-identity.json`, `search-terms.md` and the routing entry are kept as they are.
- **Cards.** The cards in `retirement.cards` (`what-it-does`, `when-to-use`, `use-cases`, `disambiguation`, `evidence`) keep their front matter byte for byte and their H1, and their body is replaced by the sections in `retirement.sections`, filled from the marker: the retirement statement (`retirement.statement`, naming every replacement as `<plane>/<id>` with its operation name, and the removal date where there is one) is the first paragraph under `## What it does`, the whole of `when-to-use.md` and `use-cases.md`, and each replacement gets a `###` heading in `disambiguation.md`. `evidence.md` keeps `## Spec source` and gains `## Retirement`: the evidence, the removal date, the replacement, and a "Last published at" line holding `cards.scaffoldMarker`, since the request does not say where Microsoft last published the operation. `pending` lists the card until a person writes it.
- **Pins.** The retired operation is pinned from now on, so a later request that changes its spec file leaves its spec copy state as it is.
- **Once retired.** Running a `retire` entry again for a retired operation replaces only its marker; its cards, completed by hand, are left as they are. A second run of the same request writes nothing.

`plan` plans no refresh for a retired operation.

## Regenerating after a generator change

A refresh builds both sides of the contract merge with the generator in the working tree, so a change to the generator alone (`lib/contract/`, `lib/spec/schema.mjs`, the `contract` section of `config.json`) never reaches a contract whose spec copy is unchanged. **regenerate** applies it. For every live operation in `index.json` (retired ones are left as they are), it generates `before` from the operation's spec copy with the generator as it was at `--since`, and `after` from the same spec copy with the generator in the working tree, and applies their difference to the committed contract with the refresh's own merge, enum resolution and key order. The generator at `--since` is the files under `regenerate.extract` of `regenerate.tool`, read from git into a temporary directory outside the repository, with its `config.json` read by this tool's loader; `--corpus` names the working tree both generators are read from. For each operation whose contract changes it writes, through the same all-or-nothing write sink as **apply**: the contract, the value directory (new top-level inputs get records, existing records keep their wording), the front matter, H1 and `## Operation` line of the operation's existing cards, and the enum files, `mapping.json` usage and `enum/index-enum.md` of the enums it resolves. It writes no spec copy, execution identity, index, routing or `## Upstream change` section. Its report lists the operations changed, each with its contract notes and enum actions, the enums `added` and `extended`, and the files written; refused, it lists the `conflicts` (and `untouchedChanges`) instead. A second run with the same `--since` writes nothing.

## The three-way refresh

The corpus spec copies are not plain copies of upstream. Annotations were added, some definitions were renamed or flattened, and a few operations were authored from a variant of the upstream route. A straight copy would undo those choices. A refresh therefore merges three versions:

- **base**: the upstream operation as it was when the corpus was last brought current (the snapshot cache, `--base-cache`), picked among the routes with the same method and path as the one most like the corpus copy;
- **corpus**: the spec copy and contract in the repository;
- **current**: the upstream operation at the request's commit.

The spec copy becomes corpus + (current − base). Where the corpus and upstream both changed one value, the run stops with a conflict, except for `description` and `summary` text and for members upstream removed, where upstream wins and the report notes it.

The contract is merged the same way: the contract generated from the corpus spec copy is the base, the contract generated from the merged copy is the new version, and only their difference is applied to the contract in the repository. Hand-made contract details (sensitivity marks, reconciliation reads, members the corpus left out) are kept, and a member upstream removed is removed with them. An enum reference stays on its enum; when upstream adds values, the enum gains them. A value the enum lists under `deprecated_values` is not new and is not added again.

A request planned without `--base-cache` has no `base`; the corpus copy itself is then the base, and `apply` refuses `--base-cache` for it.

## What it generates

- **Spec copy** (`lib/spec/`, `lib/json/`): a query value an operation's path key fixes (`?resource=context`), other than a release flag (`release.switches`), becomes `x-spotultra-fixed-value` on the query parameter of that name, and the keys in `authoring.fixedQueryValues.droppedKeys` (`enum`, `x-ms-enum`) are removed from it, as the OneLake spec copies give fixed values. This is done to the upstream operation and its base before they are merged, so a later change to the enum upstream merges cleanly, and to the merged operation, so an operation imported before it existed gains the annotation on its next refresh. The contract then carries `fixed_value` and no enum reference, and the value directory no record for the member. A `derive` takes the spec copy as it stands. An annotation the update cannot carry over is reported under `lostAnnotations`; one that the contract is generated from (the annotations named in `contract.operationAnnotations`, `parameterAnnotations`, `memberAnnotations`, `bodyAnnotations` and `responseAnnotations`) stops the run. A changed spec copy is written in the format it already has: unchanged values keep their exact text, integer-like keys keep their order, and a file that escapes non-ASCII characters as `\uXXXX` keeps doing so.
- **Contract** (`lib/contract/`): from the spec copy, by the rules the existing contracts follow. Path, query and header members in spec order, path members in placeholder order. Nested request and response objects are flattened into dotted names, with array items keeping `members`. Discriminator subtypes add `discriminators` and their members, which keep their enum unless the same member carries different enums in different branches. Where a property names a concrete subtype rather than its polymorphic base, only that subtype is a branch, and the tag member's enum is narrowed to those values. A branch lists as `required` each of its own members that the subtype requires through every object between it and the branch. A discriminator inside a subtype's members is listed once, right after the discriminator that encloses it, with `scope: {path, values}`: the enclosing discriminator's path and the values of the subtypes whose branch holds it. A nested object a subtype requires gets no `required_wrappers` entry, since the format has no scope for one; nor does a requirement that holds in one branch but not in another branch sharing the same parent object. Request enums are closed; response enums are open when the spec says `modelAsString`. A member the source requires is `required` when every object from the body root, or from its array element, down to it is required too. Otherwise it gets a `required_wrappers` entry, `always` for an object under a required chain from the body root and `parent_present` everywhere else, including every element of an array; an entry a discriminator already enforces (its tag, or a member its branch requires) is not repeated, and a member carrying a key in `contract.unwrappedMemberKeys` (a credential input, which Spotultra MCP never accepts as a control path) gets none. An operation's `x-spotultra-member-groups` (sibling members of which a request must send exactly one, as the operation's own text states) becomes the body's `member_groups` unchanged, as `contract.bodyAnnotations` maps it. A `202` is `fabric_core_lro` when the spec marks the operation long-running, otherwise `accepted_untrackable`. `x-ms-pageable` gives `pagination`, and the continuation-token query member is then left out. Members get enum references from the enum store: an existing enum with the same values, else the enum the same upstream definition already uses (extended with new values), else a new enum named `{Leaf} {id}`. An enum's known values are its `values` together with the `value` of each `deprecated_values` entry, and every comparison with the spec uses them, so a spec that still lists a deprecated value matches the enum and puts nothing back into `values`; only a value outside both is added, to `values`, and `deprecated_values` is written back unchanged. An enum that an operation outside the request uses is extended only when that operation is listed in `affected`.
Authored response schemas may use the existing `members` representation, including nested `items.members`, presence, nullable fields and `_enum` descriptors. The generator preserves that representation and resolves its enums through the same store. Standard OpenAPI `properties`, when present, remain authoritative over a legacy `members` description.

- **Value directory** (`lib/directory/`): one record per top-level input, worded from `valueDirectory.templates`; existing records keep their wording.
- **Execution identity** (`lib/identity/`): from the spec description's `## Microsoft Entra supported identities` table, citing the spec path and locator. Without a table, the existing value is kept.
- **Cards** (`lib/cards/`): front matter from the contract, the H1, and the `## Operation` line. A new operation's cards are scaffolds whose sections hold `cards.scaffoldMarker`, except `evidence.md`, which names the spec copy and the upstream location. When a refresh changes an existing operation's spec copy (the operation or any definition it reaches), `evidence.md` gets an `## Upstream change` section naming the upstream location and commit and listing the contract paths that changed; a later refresh replaces it.
- **Index and routing** (`lib/corpus/`): the entry's `path` and `last_updated` (keeping a `deprecated` marker it holds) (the upstream commit time, in UTC as `YYYY-MM-DDTHH:MM:SSZ`), `count`, and `generated_at` (the latest `last_updated`, compared as times). Routes are plain, a released/beta or preview twin entry (`null` for a twin without the flag), or a selector entry. OneLake uses a selector entry for every route, its conditions defaulting to the fixed query values. On the other planes a route held by one operation is plain; when a second operation lands on it and a release flag tells them apart, it becomes a twin entry as before; otherwise it becomes a selector entry whose options carry one `equals` condition per query member with a `fixed_value` in that option's contract (read from the contract this run writes, or the committed one for an operation the request does not name). A selector entry left with one option there becomes plain again. Once every operation is placed, each selector entry the run wrote outside OneLake must have, for every two options, one query member they fix to different values; otherwise the run stops naming the route and the two operations. An operation imported before fixed values were written has none in its contract, so refresh it in the same request as the operations that join its route.

## Configuration

The updater’s `config.json` owns allocation limits and reserved IDs, the fixed query value annotation (`authoring.fixedQueryValues`: the parameter location, the annotation and the keys it replaces), authoring and contract-generation policy, enum and identity rules, value-directory instructions, card wording, merge policy, request actions and sections, and regeneration settings. Corpus filenames, the authoring root, and operation ID and plane annotations come from `tools/shared/corpus-layout/config.json` through `layoutConfig`. Swagger extension names and source-format vocabulary come from `tools/shared/swagger/config.json` through `swaggerConfig`.

The updater’s `lib/cli.json` declares accepted command and option names and exit codes. `lib/diagnostics.json` supplies diagnostic wording, and `lib/output.json` owns JSON indentation, validation labels and the staging suffix. Diagnostics use the active option and section names from their respective settings.

`contract.responseHeaderPlanes` lists the planes whose success responses keep the headers their source declares: Fabric and OneLake. Power BI declares headers only on `202` answers accepted with nothing to follow, which `contract.responseHeaderLifecycles` keeps in every plane. Only `release.switches` supplies the active release flag names, even if updater settings include a former `authoring.flagParameters` list. Historical contract regeneration takes the saved contract rules, operation keys and merge policy from each revision; it does not use the routing flag list. The release flag names (`release.switches`) and upstream sources come from `tools/upstream-refresh/config.json` (`upstreamConfig`), and the rules of a retirement marker from the `retirement` section of `tools/shared/retirement/config.json` (`checkConfig`).

## Layout

```
update.mjs                     entry point
config.json                    expectations
lib/cli.mjs, options.mjs       commands and options
lib/commands/                  plan, apply, allocate, pending, regenerate, request writing
lib/request/                   request validation: fields, plane/ids, entries, deprecations, retirements, derivations, kinds of step, the whole request
lib/operations/                one operation: spec step, contract step, files, index and routing, deprecation, retirement; enum learning; pins; untouched-operation and shared-enum checks; refusals; saving; the generator at a commit
lib/spec/                      reading schemas, importing upstream operations, placing them in a spec copy, spec copy paths and new files, flags, base selection, pinning, duplicate ids
lib/contract/                  contract generation, enum resolution, key order, behaviour-driving annotations
lib/corpus/                    workspace, enum store, enum usage, enum files, index, routing
lib/cards/                     front matter, card writing and rewriting, sections, evidence, upstream change, dates, replacement names, retired cards
lib/directory/, lib/identity/  value directory and execution identity
lib/json/                      format-preserving JSON printing of spec copies
lib/write/                     the write sink: path guard and staged, all-or-nothing writes and removals
lib/merge.mjs                  three-way merge
lib/differences.mjs            difference listing for reports
lib/upstream/                  reading an upstream-refresh cache and opening a request's sources
lib/files.mjs, git.mjs, order.mjs, template.mjs, words.mjs, time.mjs, config.mjs
test/                          node:test suites; test/support builds a corpus and an upstream repository in a temporary directory
```

## If a run is interrupted

A run that fails leaves the tree as it was. If the process itself is stopped while it renames files into place, run `git status`. `git restore --staged --worktree -- <path>` brings back a tracked file the run changed. A file the run created shows under "Untracked files", as may a hidden `.<name>.update-operations-staged` file; check that each was written by the run, then delete it by its path. Never use `git clean`: ignored local records live in the tree.

## Tests

`node --test tools/update-operations/test/` runs offline. Each end-to-end test builds its own small corpus and an upstream git repository with two commits in the system temporary directory, so one failure does not affect another. They apply add, refresh, derive, deprecate, retire and pinning requests, regenerate contracts after a generator change (in a corpus that holds a copy of this tool, committed before and after the change), and check the files, the refusals (invalid requests, dirty tree, wrong commit, conflict, unnamed operation changing through its spec copy or a shared enum, lost behaviour-driving annotation, missing card section), the CLI commands and exit codes, and that a second run writes nothing. The spec copy test checks that every committed spec copy is reproduced byte for byte. The other suites cover each module with a case that succeeds and a case it must refuse or leave alone.
