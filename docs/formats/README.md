# Corpus file formats

One page per file type in the corpus. Each page gives the file's purpose, location, keys, invariants, what Spotultra MCP (the MCP) does with it, an example, and open questions. Paths are relative to the repository root, which is the corpus root. MCP files are cited by their path in the MCP repository.

| Page | File |
| --- | --- |
| [index.md](index.md) | `index.json` |
| [routing-index.md](routing-index.md) | `routing-index.json` |
| [power-bi-refresh-execution.md](power-bi-refresh-execution.md) | `power-bi-refresh-execution.json` |
| [fabric-job-execution.md](fabric-job-execution.md) | `fabric-job-execution.json` |
| [cli-operation-bindings.md](cli-operation-bindings.md) | `cli-operation-bindings.json` |
| [operation-permissions.md](operation-permissions.md) | `operation-permissions.json` |
| [lifecycle-policies.md](lifecycle-policies.md) | `lifecycle-policies.json` |
| [operation-contract.md](operation-contract.md) | `{plane}/{id}/operation-contract/operation-contract.json` |
| [value-directory.md](value-directory.md) | `{plane}/{id}/operation-contract/operation-contract-value-directory.json`, live operations only |
| [execution-identity.md](execution-identity.md) | `{plane}/{id}/execution-identity.json` |
| [enums.md](enums.md) | `enum/{n}/enum.json`, `enum/{n}/mapping.json`, `enum/index-enum.md` |
| [capability-gaps.md](capability-gaps.md) | `capability-gaps.json`, optional |
| [cards.md](cards.md) | `{plane}/{id}/{what-it-does,when-to-use,use-cases,search-terms,evidence,disambiguation}.md` |
| [search-labels.md](search-labels.md) | `{plane}/{id}/dimensions/{nn}.json`, `{plane}/{id}/index-dimensions.json`, `synonyms/{plane}/resources.json` |

A retired operation (an `index.json` entry carrying `retired`) keeps its contract, execution identity and six cards, and has no value directory and no value-source file; [index.md](index.md) describes the marker and [cards.md](cards.md) its cards. A deprecated operation (an entry carrying `deprecated`) is live and keeps every file; [index.md](index.md) describes its marker.

The value-source layer (`{plane}/{id}/operation-contract/operation-contract-value-source.json` of every live operation, and `value-source-rules.json`) is documented in [../value-source-format.md](../value-source-format.md). How a change to any of these files reaches an installed MCP is in [../compatibility.md](../compatibility.md). Changes are recorded in `CHANGELOG.md`.

## Plane naming

Each plane has two spellings. They are not interchangeable: every file uses exactly one of them for each key.

| Directory spelling | In-file spelling |
| --- | --- |
| `fabric` | `Fabric` |
| `power-bi` | `PowerBI` |
| `onelake` | `OneLake` |
| `microsoft-graph` | `Graph` |

The **directory spelling** (`fabric`, `power-bi`, `onelake`, `microsoft-graph`) is used by:

- the plane folders at the repository root;
- `index.json`: the keys of `ids`;
- `enum/{n}/mapping.json`: `usage[].plane_id`, written `<plane-directory>/<id>` (`fabric/1`);
- value-source files: every operation reference (`source.operation`, `produced_by`, `handed_over_by[].operation`, `lists[].conditions[].resource.operation`), written `<plane-directory>/<id>` (`power-bi/9`);
- operation references in card prose (`power-bi/187`).

The **in-file spelling** (`Fabric`, `PowerBI`, `OneLake`, `Graph`) is used by:

- `operation-contract.json`: `plane`, `concurrency.read.plane`, and `plane` in lifecycle reads (`response.variants[].lifecycle.read.plane`, `lifecycle.reads[].plane`);
- `operation-contract-value-directory.json`, `execution-identity.json` and `operation-contract-value-source.json`: `plane`;
- `routing-index.json`: `entries[].plane`;
- the front matter `plane` of all six prose cards;
- the H1 of every card (`# PowerBI 92 — Datasets_DeleteDataset`);
- all 6,471 disambiguation `###` headings (`### Fabric 109 — …`).

Card prose uses the product name `Power BI`, with a space, throughout.

The MCP maps one spelling to the other with its own provider table, `packages/server-core/config/execution/settings.json` (`providers`: `fabric` → `Fabric`, `power-bi` → `PowerBI`, `onelake` → `OneLake`, `microsoft-graph` → `Graph`). The Graph plane holds three directory lists (`microsoft-graph/1` users, `2` groups, `3` service principals). The MCP uses them in plans only when the user's Graph sign-in, made with `auth login --directory-lookup`, holds one of the scopes their contracts document, and calls them only when that sign-in was made; they are otherwise in the corpus like any other operation. An operation whose contract `plane` does not match that table cannot be described or called.

## Conventions shared by every file

- UTF-8, LF line endings, exactly one trailing newline.
- Every JSON file is serialized as `JSON.stringify(value, null, 2)` plus one newline. This holds for all 11,488 JSON files of the corpus content (root files, `enum/` and the plane folders) today; it is not true of every JSON file under `cli/` or `tools/`.
- An operation is identified by `<plane-directory>/<id>`, for example `power-bi/92`. `spotultra_id` inside files is the same number as a string.
- `index.json`, `execution-identity.json` and the cards cite source specs by their path in this repository, `tools/sources/authoring/{family}/actions/{file}.json`. The MCP does not install `tools/`, so on a user's machine those citations do not resolve.
