# Compatibility with Spotultra MCP

This page says what Spotultra MCP (the MCP) reads from the corpus, what a change here does to an installed MCP, and the order in which breaking changes must be made. How SpotUltra CLI and the contributor CI of both tools pin the corpus is at the end. The formats themselves are in [formats/](formats/README.md) and [value-source-format.md](value-source-format.md). No file carries a format version.

Every statement about the MCP comes from reading its source; MCP files are cited by their path in the MCP repository. Nothing here was confirmed by running an install. What could not be verified is listed at the end.

## How a change reaches users

- **What is installed.** The MCP's `setup` installs the npm package `spotultra-corpus` into `spotultra-data/_operations`. The `files` list of [package.json](../package.json) decides what the package holds: `index.json`, `planning/value-source-rules.json`, `enum/`, `items/`, the plane folders, `servers/microsoft/`, five files of `cli/` and `NOTICE`; npm adds `package.json`, `README.md` and `LICENSE`. `tools/`, `docs/` and any other file never reach users. A new top-level file or folder is not installed until it is in that list, and `tools/npm-package` fails when a plane or a file the MCP reads is missing from it.
- **Which version.** The corpus has its own version, the `version` in `package.json`. Installs take the version npm calls `latest`, unless the user chose another version or npm tag with `--corpus-version`. A change on `main` reaches nobody until a [version is published](../CONTRIBUTING.md#publish-a-version). Neither package names the other's version; the MCP decides by reading the content.
- **When.** Nothing changes on a user's machine until they act. `corpus check` asks npm for the newest version and previews it: operations added, removed, changed and newly retired. `status` reports whether an update is available and whether a check is due (weekly). `corpus update` (or `setup --update-corpus`) applies it, only when the user agrees, and refuses if the installed copy has local changes. The MCP client must then be restarted, because the server reads the corpus once when it starts (`packages/servers/api-operations/src/runtime.ts` and `src/composition/corpus.ts` there; install and update: `packages/spotultra-mcp/src/data/corpus.ts`).
- **What the preview counts.** An operation counts as changed when any file in its `{plane}/{id}/` folder changed, unless it is newly retired, which is counted on its own. Changes to `index.json`, `cli/exchange/operations.yaml`, `cli/exchange/deployment.json`, `cli/exchange/responses.json`, `cli/exchange/schedules.json`, `cli/model/queries.json`, `servers/microsoft/service-errors.json`, `planning/value-source-rules.json`, `enum/` or `items/` are not counted as operation changes, although they can change operations' behaviour.
- **Checks before an update replaces anything.** The new version is downloaded beside the installed one and validated with the reader the server uses (`inspectCorpus`): the catalog must build, the value-source rules file must load, and the in-kind reads declared on operation lists must pass relationship validation. If validation fails, the installed version is not touched. A first install applies the same checks.

## What the MCP reads, by file

| File | What it reads | Where |
| --- | --- | --- |
| [`cli/exchange/operations.yaml`](formats/cli-operation-bindings.md) | The CLI server checks every binding against its own supported capabilities and the installed contracts. Missing or incompatible bindings prevent CLI startup. Update the installed corpus and restart MCP. | `packages/servers/cli/src/operations/bindings.ts` |
| `planning/value-source-rules.json` | Whole file, against a closed shape. | `src/sources/store.ts`, `config/sources/shape.json` |
| `operation-contract-value-source.json` | Whole file, against a closed shape. | `src/sources/store.ts`, `src/sources/shape.ts` |
| `operation-contract.json` | MCP checks the closed grammar when loading a contract. It loads both [Fabric tracking reads](formats/lifecycle-policies.md) during catalog validation, including installation and update. Missing or duplicate roles prevent startup when producers require them. | `src/assembly/long-running.ts`, `src/contracts/loader/document.ts`, `config/shared/contract.json`, `config/contracts/grammar.json` |
| [`lists[].in_kind`](value-source-format.md#in-kind-reads) | The planner indexes supplementary reads by their owning operation and record array. The list and its peer must have matching identity mappings. Invalid joins block installation and planning. An unavailable peer value source marks that read unavailable. Each operation’s value-source digest covers its own declarations. | `src/sources/kin.ts`, `config/sources/shape.json`, `api-operations:src/planning/build.ts` |
| `index.json` | Keys of `ids`, and each entry's `retired` record, against a closed shape. Not `deprecated`. | `src/catalog/indexes.ts`, `config/catalog/indexes.json`, `src/catalog/retired.ts`, `config/catalog/retired.json` |
| Contract `selector` | Release flag and value or query and header conditions. | `src/catalog/entry.ts` |
| `operation-contract-value-directory.json` | `plane`, `spotultra_id`, `members`. | `src/execution/form.ts` |
| [`execution-identity.json`](formats/execution-identity.md) | MCP checks the identity against the catalog and reads [delegated scopes](formats/operation-permissions.md) for each live operation. Every live operation must supply a valid declaration, including operations with no documented scopes. | `src/catalog/permissions.ts`, `src/execution/scopes.ts` |
| `enum/{n}/enum.json` | `id`, `type`, `closed`, `values`. | `src/execution/resolve.ts`, `api-operations:src/composition/planning.ts` |
| `enum/{n}/mapping.json`, `enum/index-enum.md` | Nothing. | none |
| [`items/definition/{n}/definition.json` and the files under its `parts/`](formats/items.md) | Whole files, against closed shapes, when an operation linked to the item is planned. If one is missing or unusable, the plan says that the definition is unavailable and why, and the operation can still be planned. | `src/sources/definitions.ts`, `config/sources/shape.json` |
| `items/index.json`, `items/definition/{n}/evidence.md` | Nothing. | none |
| `what-it-does.md` | Front matter `capability`, `path` and `note`; first paragraph under `## What it does`. | `src/catalog/entry.ts`, `config/catalog/markdown.json` |
| `search-terms.md` | Numbered lines. | `src/catalog/entry.ts` |
| `when-to-use.md`, `use-cases.md`, `evidence.md`, `disambiguation.md` | Nothing; their paths are listed in `operation_describe`. | `config/shared/corpus.json` |

Paths in the last column are under `packages/server-core/` in the MCP repository; a path marked `api-operations:` is under `packages/servers/api-operations/`. The MCP also relies on two values it keeps in its own configuration rather than reading from the corpus: the plane spellings and allowed hosts per plane directory (`config/execution/settings.json`, `providers`), and the size limits (contract and value-source files 1 MiB, value directory 64 KiB, `enum.json` 16 KiB, each file of an item definition 64 KiB).

## Retired operations

A retired operation is one Microsoft no longer publishes, or one the service does not serve although Microsoft publishes it (15 OneLake operations that OneLake rejects although Azure Storage publishes them). It is not deleted: it stays in `index.json` and keeps its folder as a stub that tells a client the operation was retired and names the operation or operations replacing it, or says why none does.

The corpus guarantees for every retired operation that:

- its `index.json` entry carries `retired`: `removed_on`, `evidence`, and `replaced_by` (live operations only) or `no_replacement` ([formats/index.md](formats/index.md));
- its contract is kept byte for byte, and its `execution-identity.json` and six cards are kept; the cards are reduced to the retirement statement, whose first paragraph under `## What it does` names every replacement ([formats/cards.md](formats/cards.md));
- it has no `operation-contract-value-directory.json` and no `operation-contract-value-source.json`;
- no live operation's value source names it as a source, producer, hand-over or condition resource ([value-source-format.md](value-source-format.md)).

## Deprecated operations

A deprecated operation is one Microsoft still publishes but marks deprecated. It is live: its contract, value files and cards are complete. Its `index.json` entry carries `deprecated`: `retires_on`, `evidence`, and `replaced_by` (live operations only) or `no_replacement` ([formats/index.md](formats/index.md)); its `what-it-does.md` says so under `## Limitations`. 19 operations carry it.

The MCP, as of commit `128447a`, does not read `deprecated`. `inventoryOf` (`src/catalog/indexes.ts`) takes only `retired` from an entry (`config/catalog/indexes.json`, `inventory`), and an entry's keys are not checked against a closed set, so the key is accepted at install and update and ignored: the operation is searched, planned and called as before, and nothing tells a client it is deprecated except the cards. For the MCP to stop offering these operations in search and planning, it must read the key; until it does, adding or changing a `deprecated` object changes nothing on an installed MCP. An MCP that does read it should check it against the same closed shape as `retired`, or a malformed object would fail as a malformed `retired` does.

## What a change here does to an installed MCP

Only after the user runs `corpus update` and restarts. Until then the installed version is unchanged.

### The install or update is refused

The user keeps the version they had.

- `planning/value-source-rules.json` missing, not valid JSON, or not matching the MCP's shape: a key added, removed or retyped, or `kinds` not exactly the seven kinds.
- `index.json` missing, not valid JSON or without `ids`; a `retired` record that is malformed or names a replacement that is missing, retired or the operation itself (`operation_corpus_invalid`); an indexed operation whose folder lacks `operation-contract/operation-contract.json`, `what-it-does.md` or `search-terms.md`; a contract that is not valid JSON.
- An operation contract has a malformed `selector`.
- The required [Microsoft service error mappings](../servers/microsoft/service-errors.json) are missing or their digest differs from the one approved by MCP. Catalog loading stops with `service_errors_invalid`.
- A live operation is missing its `execution-identity.json` file or a valid `delegated_scopes` declaration. MCP refuses the catalog with `operation_permissions_invalid`. An explicit `{"kind":"unspecified"}` records a source that gives no scope requirement. Retired operations are exempt.

### The update is accepted and some operations stop working

The catalog still lists these operations; describing, composing, sending or calling them fails.

- **Contracts.** Another `document`, any key the MCP grammar does not know (even an optional one), an unknown vocabulary value, a `plane` that does not match the MCP's provider table, or a host not on that plane's allowed origins. Each affected operation fails with `operation_contract_invalid`, `operation_catalog_invalid` or `operation_endpoint_refused`. **Contracts are not checked at install or update**, so a contract format change published before the MCP supports it installs cleanly and then breaks every operation it touches.
- **Value sources.** A per-operation file that is missing or does not match the shape: the layer becomes `degraded` and only that operation cannot be planned. The install is accepted. A degraded file's `service_refusals` are not applied either, so a value the service refuses composes again; `tools/check-corpus` (check `service-refusals`) holds every entry to the shape the MCP reads, so that a published file never loses that protection.
- **List naming keys (pending).** Every `lists` entry now carries `key` (a list of response addresses, or null), `name` and `match_on` (CHANGELOG, Shape changes). An MCP whose `config/sources/shape.json` `list` shape lacks these three keys, or reads `key` as a single address and so refuses a list or a null, treats every value-source file that carries a list as not matching: 240 files, each degraded, so none of those operations can be planned. The MCP must accept exactly these keys and be released before this change is published.
- **Dynamic scalar on a member (pending).** `fabric/223` `executionData.parameters[].value` is now `dynamic_scalar` (CHANGELOG, Shape changes). An MCP that accepts `dynamic_scalar` only as an array's `items` refuses this contract, so `fabric/223` fails with `operation_contract_invalid`, including runs without parameters. The MCP must accept it on a member of an array element's object and be released before this change is published.
- **Omission statements (pending).** Every record that is not required, except a runtime value, carries `if_omitted` ([value-source-format.md](value-source-format.md#leaving-an-input-out)), and the shared rules file carries an `if_omitted` text. The corpus needs the MCP build whose value-source shape requires `if_omitted` on those records and accepts the rules text; an MCP without it refuses the rules file, and that MCP build refuses a corpus without the statements. The two are updated together.
- **Restated inputs (pending).** A `lists` entry may carry `restates` ([value-source-format.md](value-source-format.md#a-record)). The corpus needs an MCP whose value-source shape accepts `restates`, an optional list of `{member, input, basis}` with `evidence` or `reason`.
- **Own IDs (pending).** A `lists` entry may carry `own_id` ([value-source-format.md](value-source-format.md#a-record)). The corpus needs an MCP whose value-source shape accepts `own_id`, an optional list of response addresses. MCP 0.5.0 does not: it treats the 18 value-source files that carry it as not matching, so those operations cannot be planned.
- **Host inputs (pending).** The two `kusto` contracts take their host as an input ([operation-contract.md](formats/operation-contract.md#host-inputs)). The corpus needs an MCP whose contract grammar accepts `host_parameters` and whose provider table holds the `kusto` plane. MCP 0.6.0 has neither, and it refuses this corpus as a whole because the digest of `servers/microsoft/service-errors.json` changed.
- **Item definitions and member groups (pending).** Value sources carry `definition_ref`, `replaces` and `alone`, and contracts carry `at_most_one` groups, array `member_types` and `dynamic_scalar` parameters (CHANGELOG, 2026-12-26). The corpus needs an MCP whose value-source shape and contract grammar accept them. MCP 0.7.0 does not: it accepts the update, then refuses the contracts of 11 operations, among them creating an item, a lakehouse, a warehouse or a semantic model and running an item's job (`fabric/344`, `411`, `658`, `581`, `370`), and cannot plan 100. Together that is 104 operations. The MCP must be released with this change.
- **Poll delay (pending).** `power-bi/111`, `113`, `184` and `186` carry `poll_delay_seconds` on their `lifecycle.read` (CHANGELOG, 2026-12-27). The corpus needs an MCP whose contract grammar accepts it. MCP 0.8.0 does not: it accepts the update, then refuses these four contracts, so starting a refresh and reading its details fail. The MCP must be released with this change.
- **Ended states (pending).** `fabric/369` carries `ended_values` in the `completion` of its `lifecycle.read` ([operation-contract.md](formats/operation-contract.md)). The corpus needs an MCP whose contract grammar accepts it, an optional list of states in which the job has ended without deciding the request. An MCP without it refuses this contract, so cancelling a job fails. The MCP must be released with this change.
- **Names by opening (pending).** `power-bi/206` and `279` carry `names_by_opening` on their `200` answer ([operation-contract.md](formats/operation-contract.md)). The corpus needs an MCP whose contract grammar accepts it, an optional list of `{opening, filename}`. An MCP without it refuses these two contracts, so a report cannot be downloaded as its file. The MCP must be released with this change.
- **Scheduled job parameters (pending).** `fabric/372` and `375` carry `job` with the role `schedule`, whose job types may have `parameter_name` ([fabric-job-execution.md](formats/fabric-job-execution.md#scheduling-a-job)). The corpus needs an MCP whose contract grammar accepts both. MCP 0.8.0 does not: it accepts the update, then refuses these two contracts, so a schedule on the generic route can be neither created nor changed. The MCP must be released with this change.
- **Text downloads (pending).** `fabric/929`, `930` and `931` carry `text` in `private_artifact_output`. The corpus needs an MCP whose contract grammar accepts it. MCP 0.8.0 does not: it accepts the update, then refuses these three contracts, so a Spark driver log cannot be read. The MCP must be released with this change.
- **Values that fail after they are accepted (pending).** The value source of `fabric/515` carries `accepted_then_failed` in place of `http_status` on one `service_refusals` entry. The corpus needs an MCP whose value-source shape accepts it. MCP 0.8.0 does not: it treats the file as not matching, so `fabric/515` cannot be planned. The MCP must be released with this change.
- **Query remedies (pending).** The SQL route of `servers/microsoft/query-languages.json` carries `remedies`. The corpus needs an MCP whose query server accepts that member. MCP 0.8.0 does not: it accepts the update, then refuses the file, so its query tool stops working. The MCP must be released with this change.
- **Value directory.** Missing, or `plane`, `spotultra_id` or `members` wrong: `operation_form` and `operation_describe` fail for that operation (`operation_value_directory_invalid`).
- **Enums.** An `enum.json` whose `id`, `type`, `closed` or `values` fails the MCP's check: every operation that names it fails (`operation_enum_invalid`). An enum whose `type` differs from a member that names it: that operation's form fails. A `closed` enum that lacks a value the service returns: responses carrying that value are refused.
- **A new plane folder.** It is installed and its operations appear in search, but they cannot be described or called until the MCP adds the plane to its provider table. Every released build (0.1.0 and later) already has the `microsoft-graph` plane (in-file `Graph`, host `graph.microsoft.com`) as an optional plane: its operations are planned only when the user's Graph sign-in holds one of the scopes their contracts document (`api-operations:src/composition/corpus.ts`, `enabled`), and its `config/sources/shape.json` records the value-source keys `lookup` and `match_filter` that name its lists.

### The update is accepted and behaviour changes silently

- Changes to a valid `delegated_scopes` declaration affect permission diagnostics and optional directory lookups.
- Contract `effect` and `method` decide whether an operation is a read or a write; a write must be composed before it is sent.
- The query string of the `what-it-does.md` front matter `path` becomes a fixed, server-owned input.
- `note` in the `what-it-does.md` front matter is shown to clients with the operation. An MCP that does not know it ignores it, and no client sees the note.
- `capability`, the `## What it does` paragraph and the search terms drive search and the hierarchy. A missing key or heading leaves them empty without any error.
- Contract flags and selector conditions are shown to clients as `selector`.
- Enum `values` and `closed` change which values are offered and accepted.
- A value-source `service_refusals` entry makes compose refuse the listed values at its member for that operation, before anything is sent.
- Value-directory `instructions` are shown only when the operation's value source did not load.
- Any change to a contract's bytes changes its `operation_sha256`; a client must describe the operation again before sending.

### The update is accepted and nothing changes

- The `authority` evidence in `execution-identity.json`, `enum/{n}/mapping.json`, `enum/index-enum.md`, `items/index.json`, an item definition's `evidence.md`, and the `when-to-use`, `use-cases`, `evidence` and `disambiguation` cards.
- Card front matter other than `capability`, `path` and `note`.
- `index.json` `generated_at`, `count`, `path`, `last_updated` and `deprecated` (until the MCP reads `deprecated`).
- Value-directory `document`; `enum.json` `document`, `name` and any extra key.

## Shape changes

No file carries a format version, so nothing announces a change of shape to the MCP. A shape change is:

- a key added, renamed or removed, or a key's value changing type;
- a new value in a vocabulary that drives behaviour;
- a key keeping its name but changing meaning.

Anything else is a value change: operations or enums added or removed, new entries in value lists such as enum `values`, edited prose. Every shape change is listed under "Shape changes" in `CHANGELOG.md`.

Per file type:

- **Value sources and `planning/value-source-rules.json`**: any key or vocabulary value, because the MCP shape is closed ([value-source-format.md](value-source-format.md)).
- **`operation-contract.json`**: any key added anywhere, because the MCP grammar is closed, and any new value in `lifecycle.kind`, `execution_identity`, `method`, member `type`, `ownership`, `sensitivity.kind`/`when`, `credential_input.mode`, `credential_input.sql_token` and its keys, `sql_token.encoding`, `required_wrappers[].when`, `member_groups[].choose`, `pagination.continuation_mode`/`token_transform`, `wire_format`, `name_semantics`, `coercion`, `concurrency.kind`, `apply.location`, `etag.source`, `target.kind`, `target.origin` or `reads[].disposition`, and any new address form in a lifecycle (a binding's `from` or `to`, `completion.path`, `read.initial`, `read.match`, `continuation.to`: `response:`, `response_header:`, `path:`, `query:`). A lifecycle also changes meaning without a new key or value, and that is a shape change too: an empty `pending_values` or `failed_values`, a status read's variant whose lifecycle reads that same operation (a pending answer), `accepted_with_reconciliation_read` on a status other than `202`, or a linked read that is a HEAD (`CHANGELOG.md` lists each under the change that brought it).
- **Contract selectors** require coordinated updates for new shapes, operators, locations or value formats.
- **`index.json`**, **`operation-contract-value-directory.json`**, **`execution-identity.json`**: keys, and for execution identity a new `execution_identity` value.
- **Enums and cards**: the `enum.json` keys the MCP checks, the card front matter keys `capability`, `path` or `note`, and the headings `## What it does` and `## Search terms`.

## Order for a breaking change

1. **The MCP first.** Spotultra MCP gains support for the new shape (for value sources: `packages/server-core/config/sources/shape.json`; for contracts: the loader and grammar).
2. **Then the corpus.** Only then is the change published here, with a "Shape changes" entry in `CHANGELOG.md`.

How an older MCP reacts if the corpus goes first:

- **Value-source rules**: the closed shape fails validation, so the installed version stays in use. A per-operation value-source file that does not match only degrades that operation.
- **`index.json`, and the parts of `what-it-does.md` and `search-terms.md` the catalog needs to load**: a change that stops the catalog from building is refused at validation, and the user keeps their version. A change that only empties a value (a renamed heading or front matter key) is accepted and silently degrades search.
- **Fabric jobs** — Each of the [five scheduler contracts](formats/fabric-job-execution.md) declares its `job` role. For the three it uses, the CLI validates the linked reads, fields, supported job types and status groups at startup. Update the MCP reader and installed corpus together, restart the client and rebuild plans that use changed contracts.
- **Power BI refresh** — The [refresh declarations](formats/power-bi-refresh-execution.md) extend the closed contract grammar. Deploy the matching MCP reader and corpus together and restart the client. The CLI checks both sets of bindings, the personal references and the two execution-detail reads at startup. Rebuild plans that depend on changed contracts.
- **Missing-item diagnostics** — The [GET declarations](formats/cli-operation-bindings.md#missing-item-diagnostics) extend the closed operation contract grammar. Use the matching MCP build and corpus together. Existing write-recovery declarations keep their separate meaning.
- **CLI bindings** — The CLI server needs the matching runtime mappings and reader. A new DAX template or Microsoft diagnostic selector also requires review of the corresponding MCP digest. Updating only one side prevents CLI startup. Update the installed corpus and restart MCP after updating the reader.
- **Delegated scopes** — A client that expects a separate permissions table cannot read per-operation declarations. The new reader also needs the updated corpus for scope advice and optional directory lookups.
- **Fabric lifecycle tracking** — Update MCP and the installed corpus as a pair. Clients that expect the old table cannot load the new tracking declarations. The contract reader requires both roles for any live `fabric_core_lro` operation. Rebuild plans that depend on a changed tracking contract.
- **Other contracts and enums** — A client can accept an update and fail when loading an affected operation.

So never publish a contract, enum or card shape change before the MCP that reads it has been released.

## SpotUltra CLI and the CI pins

MCP installs the [CLI runtime mappings and model queries](formats/cli-operation-bindings.md#request-and-response-mappings). Changes to [compiled exchange conventions](formats/cli-operation-bindings.md#shared-cli-conventions) require a matching MCP build. The SpotUltra CLI distribution carries its own copy of the full tree. CLI builds and CI use pinned commits. CLI files are cited by their path in the CLI repository.

- **Build.** The CLI's `setup.py` copies this repository's `cli/` folder into the package (`src/spotultra/data/`) when it builds. It finds the corpus at `SPOTULTRA_CLI_CORPUS_ROOT`, or else at a sibling `spotultra-corpus` checkout. The wheel and source distribution carry that copy, so an installed CLI reads only what was copied when it was built.
- **Release pin.** `release-corpus.json` names this repository and one full 40-character commit. The PyPI workflow (`.github/workflows/publish-pypi.yml`) builds only from that commit. Its optional `corpus_ref` input is a check: the run stops when it differs from the pin (`scripts/release-corpus.py`). The `Source checks` workflow checks that the pin is well formed.
- **CI pin.** The CLI and MCP contributor CI (`.github/workflows/contributor-ci.yml` in each repository) check out this repository at the commit in the repository variable `SPOTULTRA_CI_CORPUS_REF`, and fail unless it is a full 40-character commit. The CLI builds against it (`SPOTULTRA_CLI_CORPUS_ROOT`) and the MCP's tests read it (`SPOTULTRA_TEST_CORPUS_ROOT`). It is separate from the release pin.
- **This repository's CI.** The `check` workflow (`.github/workflows/check.yml`) runs the [corpus checks](../CONTRIBUTING.md#checks) on each pull request, on Ubuntu with Node 18 and the current LTS. After a merge into `main` it only signs the source snapshot. The binding check validates the CLI mappings, model queries and Microsoft error profile as well as the workspace and personal operation contracts. Whether the CLI can use a change to `cli/` is shown only by the CLI's own CI once `SPOTULTRA_CI_CORPUS_REF` points at it.

So a change here reaches CLI users only through a CLI release whose `release-corpus.json` names a commit that holds it, and reaches CLI or MCP CI only when `SPOTULTRA_CI_CORPUS_REF` is moved to such a commit. The pinned commit must be on GitHub. A later corpus commit cannot change a CLI release that is already built.

## Not verified

- No install, update or launch was run against this corpus; every effect above is read from the MCP source.
- The contract loader's checks were traced for `document`, the closed key sets, `lifecycle.kind`, `execution_identity`, member types and `name_semantics`. That every other vocabulary in the per-file list above is closed is inferred from `config/contracts/grammar.json` and the loader layout under `packages/server-core/src/contracts/`, not traced value by value. Member `format` is accepted as any non-blank string at load; how an unknown format is treated when a request is validated was not traced.
- How `operation_plan` behaves when an operation's value-directory form fails was not traced.
- The preview's operation counts come from `corpusChange` in `packages/servers/api-operations/src/composition/inspect.ts`, which counts only paths under plane folders. Whether `corpus check` reports changes to other files some other way was not checked.
- There is no way, from this repository, to know which MCP builds users run, so "the MCP that reads it has been released" cannot be checked here.
