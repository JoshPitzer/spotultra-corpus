# Prose cards

Six Markdown files per operation that describe it for a person or an agent choosing an operation: what it does, when to use it, example use cases, search phrases, the evidence behind the contract, and which operations it is confused with.

Location: `{plane}/{id}/{card}.md`, six per operation (7,794 files). Maintained by `tools/update-operations` (see [CONTRIBUTING.md](../../CONTRIBUTING.md)) and edited by hand where it needs judgement; not a derived file.

| Card | Holds |
| --- | --- |
| `what-it-does.md` | The operation line, what it does, what it returns or changes, who can call it and at what scope, limitations. |
| `when-to-use.md` | Situations in which this is the right operation. |
| `use-cases.md` | One to three worked use cases. |
| `search-terms.md` | Phrases a person might use to ask for it. |
| `evidence.md` | The spec source and the source text the contract rests on, plus findings and decisions specific to the operation. |
| `disambiguation.md` | Operations it is commonly confused with, and how to choose. |

## Front matter

Every card starts with the same YAML-style block between `---` lines: one `key: value` per line, in this order.

| Key | Type | Meaning |
| --- | --- | --- |
| `plane` | text | `Fabric`, `PowerBI`, `OneLake`, `Kusto` or `Graph`. |
| `spotultra_id` | quoted text | The operation number in double quotes (`"92"`). |
| `operation_id` | text | The contract's `operation`. |
| `capability` | text | `domain/area/action` (`semantic-models/semantic-model/delete`). 57 domains, 1,143 distinct values; 127 values are shared by more than one operation. |
| `method` | text | The contract's `method`. |
| `path` | text | The contract's `path`, plus `?{flag}={value}` for each of the 100 operations whose contract has a required `beta` or `preview` query flag, giving the value the operation needs (`/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false`). |
| `host` | text | The contract's `host`. |
| `is_write` | `true` or `false` | Whether the operation changes anything: `false` when the contract's `effect` is `"read"` or, with no `effect`, its `method` is `GET` or `HEAD`; otherwise `true`. |
| `document` | text | The card's own name without `.md` (`what-it-does`). |
| `note` | text | Optional, and only in `what-it-does.md`. What an agent must know about the operation before it sends it ([Note](#note)). |

`plane`, `spotultra_id`, `operation_id`, `capability`, `method`, `path` and `host` are identical across the six cards of an operation.

### Note

`note` is one line that a client is shown with the operation, before it is sent. Write one only when all of these hold:

1. It changes which operation the agent chooses, what it sends, or what it tells the person before it sends.
2. No input, `if_omitted` statement, service refusal or [item definition](items.md) can carry it.
3. It is one line, and does not merely repeat the first paragraph under `## What it does`.

`tools/check-corpus` checks only the place of the line and that it holds text (check `cards`). `tools/update-operations` keeps it when it rewrites the front matter. The facts behind a note stand in the operation's `evidence.md`, or in the source or ruling they come from.

## Body

- One H1, `# {plane} {id} — {operation_id}` (`# PowerBI 92 — Datasets_DeleteDataset`).
- `what-it-does.md`: `## Operation`, `## What it does`, `## What it returns or changes`, `## Who can call it and at what scope`, `## Limitations`, in that order. The cards of the live operations among `onelake/2` to `onelake/71` have no `## What it returns or changes`; those of `onelake/72` to `85` and of the 15 retired OneLake operations have it.
- `when-to-use.md`: `## Use this when`, then a bulleted list (1,287 cards) or a numbered list (`fabric/496` to `fabric/507`).
- `use-cases.md`: numbered H2s, `## 1. {title}`, `## 2. …`; 3 in 1,150 cards, 2 in 70, 1 in 77 (the 29 retired operations among them).
- `search-terms.md`: `## Search terms`, then a numbered list `1. …`; 10 terms in 1,112 cards, 12 in 58 (the 13 retired beta and preview operations, `fabric/347` and 44 of `fabric/851` to `916`), 2 to 5 in the rest.
- `evidence.md`: always starts with `## Spec source`, naming the spec by its repository path; that path equals the operation's `index.json` `path`. The sections after it vary (135 different sequences of `##` headings); `## Documentation sources` appears in 969 cards. Under it, `###` headings name the sources, as [Sources and quotation](#sources-and-quotation) describes: a spec copy (`` ### `tools/sources/authoring/….json` (spec record) ``, in 950 cards), a Fabric documentation file at a pinned commit (`### https://github.com/MicrosoftDocs/fabric-docs/blob/{commit}/docs/….md`, in 36 cards, and in 2 more under `## Column type representation`), or a published page linked for reference (`### https://learn.microsoft.com/…`).
- `disambiguation.md`: `## Commonly confused with`, then one `### {plane} {id} — {operation}` per confused operation with "Choose … when:" lines. 41 cards list none and say so in a sentence.
- A principal named by sign-in name. Some operations take a principal only as its Microsoft Entra object ID (an input that is an `external:microsoft-entra` gap, named `…principal.id`), while an operation on the other plane makes the same change and takes a user's sign-in name (a `person` input that accepts `user-principal-name`, or an `emailAddress`). The `principal-pointers` check of `tools/check-corpus` finds every such pair by rule (same method, and the same `capability` or the same path once the two planes' names for one collection are read as one) and requires that each card names the other: the object-ID side in a sentence of the first paragraph under `## What it does`, which is the summary a client sees, and both sides in a `disambiguation.md` entry that says which of the two takes the sign-in name. Five pairs today: `fabric/576` with `power-bi/245`, `fabric/36` with `power-bi/266` and `power-bi/47`, `fabric/574` with `power-bi/37`, `fabric/88` with `power-bi/44`. Their `when-to-use.md` cards carry the same pointer as a bullet. A group or a service principal is named by its object ID on both planes.

## Retired operations

A retired operation (an `index.json` entry carrying `retired`, see [index.md](index.md)) keeps all six cards. Their front matter is unchanged, `capability` and `path` included, and still agrees with the contract, which is kept as it was last live. Their bodies keep each card's structure and say only that the operation is retired:

- `what-it-does.md`: `## Operation` keeps the operation line. The first paragraph under `## What it does` is the retirement statement, the summary a client sees: "Retired: Microsoft no longer publishes this operation. Use fabric/58 (`Domains_GetDomain`) instead." For an operation the service does not serve, it says so: "Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it." It names every replacement by its `<plane>/<id>` (with its `when`, where given), or says that no operation replaces it and why, and gives the removal date where `removed_on` has one. The other sections say the operation should not be called and point to `evidence.md`.
- `when-to-use.md` and `use-cases.md`: one bullet, and one `## 1.` use case, holding the statement.
- `disambiguation.md`: one `### {plane} {id} — {operation}` per replacement, saying it replaces this operation, or a sentence saying none does.
- `evidence.md`: `## Spec source` as before, then `## Retirement`: the marker's evidence (what Microsoft removed, or what the service does not serve, where and when this was seen), the removal date or that none is recorded, the last upstream location the operation was published at, the replacement, and what the spec copy said about the operation's status. The same sourcing rule applies; the 29 retired operations' cards state their facts in their own words and quote nothing.
- `search-terms.md`: the terms are kept, so a model that knows the operation from training data still finds it, and the operation's name and method and path are added.

`tools/update-operations` writes the reduced `what-it-does.md`, `when-to-use.md`, `use-cases.md`, `disambiguation.md` and `evidence.md` from the `retire` request, and leaves the last published location for a person to complete. `tools/check-corpus` checks that the statement names every replacement (check `retired-statement`).

## Sources and quotation

A card may quote only openly licensed text, and names where each quotation comes from:

- **The operation's spec copy** under `tools/sources/authoring/` (MIT; [NOTICE](../../NOTICE) items 1 to 3; the spec copy of the three Graph directory lists, item 11, and that of the two Kusto operations are written by hand in this repository's own words). In `evidence.md`, a quotation stands under the heading `` ### `{spec path}` (spec record) ``. It is followed by the JSON path of each spec string it comes from, in parentheses: `` "Returns a list of capacities …" (`paths["/v1/capacities"]["get"].summary`, `paths["/v1/capacities"]["get"].description`) ``. A quotation that spans sentences may name one path per sentence. The words must occur in those strings; markup, punctuation and case may differ.
- **The Microsoft Fabric documentation** (`MicrosoftDocs/fabric-docs`, CC BY 4.0; NOTICE item 4), at the commit NOTICE pins. A quotation stands under a heading giving the file's URL at that commit, `### https://github.com/MicrosoftDocs/fabric-docs/blob/{commit}/docs/{file}.md`, or, in the OneLake cards, in a bullet that gives that URL.

Microsoft Learn REST API reference pages (`learn.microsoft.com/…/rest/api/…`) have no open licence (NOTICE item 5). A card may link one, as a heading under `## Documentation sources` or in a sentence, but reproduces none of its text. Under such a heading, facts are stated in the card's own words. Interface lines, field names, values and figures are facts, and inline code may quote them. A heading with nothing else under it carries the line "Linked for reference. No text from this page is reproduced here." A sample request or response that exists only on such a page is described by its shape, from the contract, with no sample values. The same holds for any other page whose terms are unknown (NOTICE item 10).

`node tools/card-sources/cli.mjs check` enforces the parts that can be checked mechanically: no quotation of three or more words, no code block and no GUID other than the all-zero one (a sample id) in a line attributed to a reference page; every quotation under a spec-record heading occurs in that spec, at the locators it names. [tools/card-sources](../../tools/card-sources/README.md) also measures and re-attributes passages against the spec copies and the documentation.

## Invariants

All of these hold today unless listed under Open questions.

- Each operation folder holds exactly the six cards, `execution-identity.json` and `operation-contract/`.
- The front matter is the first nine keys above, in that order, one `key: value` line each, followed in `what-it-does.md` by `note` where the operation has one. A value is the raw text after `key: `, as the MCP reads it; the block is not read as YAML. Only `spotultra_id` is quoted.
- Front matter `plane`, `operation_id`, `method` and `host` equal the contract's; `spotultra_id` equals the folder; `document` equals the file name; `capability` is three lower-case hyphenated segments. `tools/check-corpus` enforces the front matter (check `cards`), and that all six cards of an operation agree on every key they share except `document` (check `card-agreement`).
- The front matter `path` without its query equals the contract `path`. It has a query exactly when the contract has a required `beta` or `preview` query member, and the query is that one flag with the value the operation needs. The query (or its absence) equals the flag selector in the operation contract, where it has one (no query for a `null` option), and the release-flag parameter of the `x-spotultra-full-path` annotation of its operation in the source spec copy. `fabric/32`, `fabric/317` and `fabric/827` have an optional `beta` query member that the caller sets, and no query in the front matter `path`. `tools/check-corpus` enforces this (check `card-path`).
- `is_write` is `false` when the contract's `effect` is `"read"` or, with no `effect`, the `method` is `GET` or `HEAD`; otherwise `true`. `tools/check-corpus` enforces this (check `card-write-flag`).
- Every operation named in a disambiguation heading exists, and the name given matches its contract. One heading adds a note after the name (`fabric/105`: `### Fabric 106 — Workspaces_ListWorkspaces (caller-scoped variant)`).
- Every H1 and every disambiguation `###` heading writes the plane in the in-file spelling (`Fabric`, `PowerBI`, `OneLake`, `Kusto`, `Graph`), and each `###` heading names one operation.
- No card attributes a quotation of three or more words, a code block or a sample id (a GUID other than the all-zero one) to a Microsoft Learn REST reference page, and every quotation under a spec-record heading occurs in that spec at the locators it names. `tools/card-sources` enforces this (`node tools/card-sources/cli.mjs check`).

## What the MCP does with it

For a retired operation the first paragraph under `## What it does` is the retirement statement, so search shows it as the operation's summary.

`packages/server-core/src/catalog/entry.ts` reads two cards of every operation when the catalog is created, with the patterns in `packages/server-core/config/catalog/markdown.json`:

- `what-it-does.md`: from the front matter only `capability`, `path` and `note`. `capability` is split on `/` into domain, area and action for `operation_hierarchy` and the search filters. The query string of `path` becomes fixed query values: the form marks those inputs as server-owned and the MCP sends that value itself. `note` is shown in the plan, in the run's reply, in the short search and in the form. From the body, the first paragraph under `## What it does` becomes the operation's summary.
- `search-terms.md`: every numbered line `1. …` is added to the search text.

A missing or unreadable `what-it-does.md` or `search-terms.md` fails catalog creation: selection fails at launch, and install or update refuses the version. A missing heading or key does not fail; it leaves the summary, the search terms or the category empty.

The other four cards, and the front matter keys `plane`, `spotultra_id`, `operation_id`, `method`, `host`, `is_write` and `document`, are not read by any consumer code. `operation_describe` lists the six card paths under `documents` (from `packages/server-core/config/shared/corpus.json`) for a client to open, and the files are installed.

The MCP parses front matter values as raw text after `key: `. Quoting `capability`, `path` or `note` would put the quotes into the value.

## Example

Front matter and H1 of `power-bi/92/what-it-does.md`:

```markdown
---
plane: PowerBI
spotultra_id: "92"
operation_id: Datasets_DeleteDataset
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 92 — Datasets_DeleteDataset
```

Body of `power-bi/92/search-terms.md` (first four of its terms):

```markdown
## Search terms

1. Delete a dataset from My Workspace
2. Remove my personal Power BI dataset
3. Clean up a test push dataset in My Workspace
4. Delete a dataset I no longer need
```

## Open questions

- The evidence cards of the 70 live OneLake operations also cite documentation pages by paths that are not in this repository.
