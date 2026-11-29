# Compatibility with Spotultra MCP

This page says what Spotultra MCP (the MCP) reads from the corpus, what a change here does to an installed MCP, and the order in which breaking changes must be made. The formats themselves are in [formats/](formats/README.md) and [value-source-format.md](value-source-format.md). No file carries a format version.

Every statement about the MCP comes from reading its source; MCP files are cited by their path in the MCP repository. Nothing here was confirmed by running an install. What could not be verified is listed at the end.

## How a change reaches users

- **What is installed.** The MCP's `setup` installs the corpus into `spotultra-data/_operations` by a git sparse checkout of `index.json`, `routing-index.json`, `value-source-rules.json`, `enum/` and the plane folders named by the keys of `index.json` `ids` (`packages/servers/api-operations/src/composition/inspect.ts`, `corpusContent`). `tools/`, `docs/`, `README.md`, `CHANGELOG.md`, `AGENTS.md` and any other root file never reach users. A new top-level file or folder is not installed until the MCP adds it to that list. The MCP source that reads `capability-gaps.json` (its decision 0016, not yet released when this was written) adds that file to the list; earlier builds never install it, and the MCP treats a missing file as no gaps. The same list also names `in-kind-lists.json`, which this corpus does not have.
- **Which commit.** Installs follow the tip of the default branch, `main`, unless the user chose another ref with `--corpus-ref`. There are no release tags.
- **When.** Nothing changes on a user's machine until they act. `corpus check` fetches and previews the available commit: operations added, removed and changed. `status` reports whether an update is available and whether a check is due (weekly). `corpus update` (or `setup --update-corpus`) applies it, only when the user agrees, and refuses if the installed copy has local changes or commits. The MCP client must then be restarted, because the server reads the corpus once when it starts (`packages/spotultra-mcp/src/data/corpus.ts`; `docs/decisions/0009-corpus-installed-from-git.md`).
- **What the preview counts.** An operation counts as changed when any file in its `{plane}/{id}/` folder changed. Changes to `index.json`, `routing-index.json`, `value-source-rules.json`, `capability-gaps.json` or `enum/` are not counted as operation changes, although they can change operations' behaviour.
- **Checks before an update replaces anything.** The commit is checked out and validated with the reader the server uses (`inspectCorpus`): the catalog must build and the value-source rules file must load. If validation fails, the corpus returns to the previous commit. A first install applies the same checks.

## What the MCP reads, by file

| File | What it reads | Where |
| --- | --- | --- |
| `value-source-rules.json` | Whole file, against a closed shape. | `src/sources/store.ts`, `config/sources/shape.json` |
| `operation-contract-value-source.json` | Whole file, against a closed shape. | `src/sources/store.ts`, `src/sources/shape.ts` |
| `operation-contract.json` | Whole file, against a closed grammar; `document` must be `operation-contract`, checked each time the operation is loaded, never at install or update. | `src/contracts/loader/document.ts`, `config/shared/contract.json`, `config/contracts/grammar.json` |
| `capability-gaps.json` (optional) | Whole file, against a closed shape, with `document` `capability-gaps`, checked when the corpus is validated at install and update and when the server starts; every `nearest` and `not` operation must be live, gap ids unique, and each gap needs a phrase with a word. Absent means no gaps. | `src/sources/gaps.ts`, `config/sources/shape.json`, `config/sources/layout.json` |
| `index.json` | Keys of `ids` only. | `src/catalog/indexes.ts` |
| `routing-index.json` | `entries[].plane`, `flag`, `options[].id`/`value`, `selector_options[].id`/`conditions`. | `src/catalog/indexes.ts` |
| `operation-contract-value-directory.json` | `plane`, `spotultra_id`, `members`. | `src/execution/form.ts` |
| `execution-identity.json` | Nothing. | none |
| `enum/{n}/enum.json` | `id`, `type`, `closed`, `values`. | `src/execution/resolve.ts`, `src/composition/planning.ts` |
| `enum/{n}/mapping.json`, `enum/index-enum.md` | Nothing. | none |
| `what-it-does.md` | Front matter `capability` and `path`; first paragraph under `## What it does`. | `src/catalog/entry.ts`, `config/catalog/markdown.json` |
| `search-terms.md` | Numbered lines. | `src/catalog/entry.ts` |
| `when-to-use.md`, `use-cases.md`, `evidence.md`, `disambiguation.md` | Nothing; their paths are listed in `operation_describe`. | `config/shared/corpus.json` |

Paths in the last column are under `packages/servers/api-operations/` in the MCP repository. The MCP also relies on two values it keeps in its own configuration rather than reading from the corpus: the plane spellings and allowed hosts per plane directory (`config/execution/settings.json`, `providers`), and the size limits (contract and value-source files 1 MiB, value directory 64 KiB, `enum.json` 16 KiB).

## Retired operations

A retired operation is one Microsoft no longer publishes. It is not deleted: it stays in `index.json` and keeps its folder as a stub that tells a client the operation was retired and names the operation or operations replacing it.

The corpus guarantees for every retired operation that:

- its `index.json` entry carries `retired`: `removed_on`, `evidence`, and `replaced_by` (live operations only) or `no_replacement` ([formats/index.md](formats/index.md));
- its contract is kept byte for byte, and its `execution-identity.json`, six cards and `routing-index.json` entry are kept; the cards are reduced to the retirement statement, whose first paragraph under `## What it does` names every replacement ([formats/cards.md](formats/cards.md));
- it has no `operation-contract-value-directory.json` and no `operation-contract-value-source.json`;
- no live operation's value source names it as a source, producer, hand-over or condition resource ([value-source-format.md](value-source-format.md)).

## What a change here does to an installed MCP

Only after the user runs `corpus update` and restarts. Until then the installed commit is unchanged.

### The install or update is refused

The user keeps the commit they had.

- `value-source-rules.json` missing, not valid JSON, or not matching the MCP's shape: a key added, removed or retyped, or `kinds` not exactly the seven kinds.
- `index.json` missing, not valid JSON or without `ids`; an indexed operation whose folder lacks `operation-contract/operation-contract.json`, `what-it-does.md` or `search-terms.md`; a contract that is not valid JSON.
- `routing-index.json` missing, not valid JSON, or without `entries`.
- `capability-gaps.json`, where the MCP build installs it and the file is present: not valid JSON, not matching its shape, repeating a gap id, a gap with no phrase that has a word, or naming an operation that is not live (`capability_gaps_unavailable`). This is checked after checkout, so the corpus returns to the previous commit.

### The update is accepted and some operations stop working

The catalog still lists these operations; describing, composing, sending or calling them fails.

- **Contracts.** Another `document`, any key the MCP grammar does not know (even an optional one), an unknown vocabulary value, a `plane` that does not match the MCP's provider table, or a host not on that plane's allowed origins. Each affected operation fails with `operation_contract_invalid`, `operation_catalog_invalid` or `operation_endpoint_refused`. **Contracts are not checked at install or update**, so a contract format change published before the MCP supports it installs cleanly and then breaks every operation it touches.
- **Value sources.** A per-operation file that is missing or does not match the shape: the layer becomes `degraded` and only that operation cannot be planned. The install is accepted. A degraded file's `service_refusals` are not applied either, so a value the service refuses composes again; `tools/check-corpus` (check `service-refusals`) holds every entry to the shape the MCP reads, so that a published file never loses that protection.
- **Value directory.** Missing, or `plane`, `spotultra_id` or `members` wrong: `operation_form` and `operation_describe` fail for that operation (`operation_value_directory_invalid`).
- **Enums.** An `enum.json` whose `id`, `type`, `closed` or `values` fails the MCP's check: every operation that names it fails (`operation_enum_invalid`). An enum whose `type` differs from a member that names it: that operation's form fails. A `closed` enum that lacks a value the service returns: responses carrying that value are refused.
- **A new plane folder.** It is installed and its operations appear in search, but they cannot be described or called until the MCP adds the plane to its provider table. The `microsoft-graph` plane (in-file `Graph`, host `graph.microsoft.com`) is the case today; the value-source keys `lookup` and `match_filter` that name its lists need an MCP build whose `config/sources/shape.json` records them, or the files that carry them do not match the shape and those operations cannot be planned.

### The update is accepted and behaviour changes silently

- Contract `effect` and `method` decide whether an operation is a read or a write; a write must be composed before it is sent.
- The query string of the `what-it-does.md` front matter `path` becomes a fixed, server-owned input.
- `capability`, the `## What it does` paragraph and the search terms drive search and the hierarchy. A missing key or heading leaves them empty without any error.
- `routing-index.json` flags and selector conditions are shown to clients as `selector`.
- Enum `values` and `closed` change which values are offered and accepted.
- A value-source `service_refusals` entry makes compose refuse the listed values at its member for that operation, before anything is sent.
- Value-directory `instructions` are shown only when the operation's value source did not load.
- Any change to a contract's bytes changes its `operation_sha256`; a client must describe the operation again before sending.

### The update is accepted and nothing changes

- `execution-identity.json`, `enum/{n}/mapping.json`, `enum/index-enum.md`, and the `when-to-use`, `use-cases`, `evidence` and `disambiguation` cards.
- Card front matter other than `capability` and `path`.
- `index.json` `generated_at`, `count`, `path` and `last_updated`.
- `routing-index.json` `document`, plain entries, and every `method` and `path`.
- Value-directory `document`; `enum.json` `document`, `name` and any extra key.

## Shape changes

No file carries a format version, so nothing announces a change of shape to the MCP. A shape change is:

- a key added, renamed or removed, or a key's value changing type;
- a new value in a vocabulary that drives behaviour;
- a key keeping its name but changing meaning.

Anything else is a value change: operations or enums added or removed, new entries in value lists such as enum `values`, edited prose. Every shape change is listed under "Shape changes" in `CHANGELOG.md`.

Per file type:

- **Value sources and `value-source-rules.json`**: any key or vocabulary value, because the MCP shape is closed ([value-source-format.md](value-source-format.md)).
- **`operation-contract.json`**: any key added anywhere, because the MCP grammar is closed, and any new value in `lifecycle.kind`, `execution_identity`, `method`, member `type`, `ownership`, `sensitivity.kind`/`when`, `credential_input.mode`, `credential_input.sql_token` and its keys, `sql_token.encoding`, `required_wrappers[].when`, `member_groups[].choose`, `pagination.continuation_mode`/`token_transform`, `wire_format`, `name_semantics`, `coercion`, `concurrency.kind`, `apply.location`, `etag.source`, `target.kind`, `target.origin` or `reads[].disposition`, and any new address form in a lifecycle (a binding's `from` or `to`, `completion.path`, `read.initial`, `read.match`, `continuation.to`: `response:`, `response_header:`, `path:`, `query:`). A lifecycle also changes meaning without a new key or value, and that is a shape change too: an empty `pending_values` or `failed_values`, a status read's variant whose lifecycle reads that same operation (a pending answer), `accepted_with_reconciliation_read` on a status other than `202`, or a linked read that is a HEAD (`CHANGELOG.md` lists each under the change that brought it).
- **`routing-index.json`**: a new entry shape, a new `operator` or `location`, or a change to how `value` is written.
- **`index.json`**, **`operation-contract-value-directory.json`**, **`execution-identity.json`**: keys, and for execution identity a new `execution_identity` value.
- **`capability-gaps.json`**: any key added, renamed or removed at any level, because the MCP shape is closed, and a change in how `phrases` match ([formats/capability-gaps.md](formats/capability-gaps.md)).
- **Enums and cards**: the `enum.json` keys the MCP checks, the card front matter keys `capability` or `path`, and the headings `## What it does` and `## Search terms`.

## Order for a breaking change

1. **The MCP first.** Spotultra MCP gains support for the new shape (for value sources and capability gaps: `config/sources/shape.json`; for contracts: the loader and grammar).
2. **Then the corpus.** Only then is the change published here, with a "Shape changes" entry in `CHANGELOG.md`.

How an older MCP reacts if the corpus goes first:

- **Value-source rules and capability gaps**: the closed shape fails validation after checkout, so the corpus returns to the previous commit. A per-operation value-source file that does not match only degrades that operation.
- **`index.json`, `routing-index.json`, and the parts of `what-it-does.md` and `search-terms.md` the catalog needs to load**: a change that stops the catalog from building is refused at validation, and the user keeps their commit. A change that only empties a value (a renamed heading or front matter key) is accepted and silently degrades search.
- **Contracts and enums**: nothing guards them. The update is accepted and the affected operations fail until the MCP is updated.

So never publish a contract, enum or card shape change before the MCP that reads it has been released.

## Not verified

- No install, update or launch was run against this corpus; every effect above is read from the MCP source.
- The contract loader's checks were traced for `document`, the closed key sets, `lifecycle.kind`, `execution_identity`, member types and `name_semantics`. That every other vocabulary in the per-file list above is closed is inferred from `config/contracts/grammar.json` and the loader layout under `src/contracts/`, not traced value by value. Member `format` is accepted as any non-blank string at load; how an unknown format is treated when a request is validated was not traced.
- How `operation_plan` behaves when an operation's value-directory form fails was not traced.
- The preview's operation counts come from `corpusChange` in `src/composition/inspect.ts`, which counts only paths under plane folders. Whether `corpus check` reports changes to other files some other way was not checked.
- The `capability-gaps.json` reader was read from the MCP source on 2026-11-15, before the build carrying it was released; the released build may differ.
- There is no way, from this repository, to know which MCP builds users run, so "the MCP that reads it has been released" cannot be checked here.
