# index.json

The inventory of the corpus: which planes exist and which operation ids each plane holds, with the source spec each operation was written from, and which of them are retired. The folder that contains `index.json` is the corpus root.

Location: `index.json` at the repository root. Maintained by `tools/update-operations` (see [CONTRIBUTING.md](../../CONTRIBUTING.md)) and edited by hand where it needs judgement; not a derived file.

## Keys

| Key | Type | Meaning |
| --- | --- | --- |
| `generated_at` | string, ISO 8601 UTC | When the file was last generated. `2026-11-13T00:42:35Z`. |
| `count` | integer | Number of operations in `ids`, across all planes. `1224`. |
| `ids` | object | Plane directory name (`fabric`, `microsoft-graph`, `onelake`, `power-bi`) → object of operations. |
| `ids.{plane}.{id}` | object | One operation. The key is the operation number as a string. |
| `ids.{plane}.{id}.path` | string | The source spec the operation was written from, as a path in this repository (`tools/sources/authoring/{family}/actions/{file}.json`). 288 distinct specs. |
| `ids.{plane}.{id}.last_updated` | string, ISO 8601 UTC | A last-updated time for the operation's source. See Open questions. |
| `ids.{plane}.{id}.retired` | object | Present only on a retired operation: one Microsoft no longer publishes, kept as a stub that says so and names what replaces it. 13 entries. Absent on a live operation. See "The retired object". |

## The retired object

A closed object: no other key is allowed, at any level.

| Key | Type | Meaning |
| --- | --- | --- |
| `removed_on` | string `YYYY-MM-DD`, or `null` | Required. The day Microsoft removed the operation, when the recorded evidence states one; otherwise `null`. A day on which the removal was observed is not a removal date and belongs in `evidence`. `null` in all 13 entries. |
| `evidence` | string | Required, non-blank. Plain sentences shown to a client as they are: what Microsoft removed, where and when this was seen. |
| `replaced_by` | array | The operations to use instead, each `{operation, when?}`. Non-empty, no operation twice. |
| `replaced_by[].operation` | string | Required. `<plane>/<id>` of an operation in `ids` that is not retired and is not this operation. |
| `replaced_by[].when` | string | Optional, non-blank. When this replacement applies, where there are several. |
| `no_replacement` | object | `{reason}`: a non-blank `reason` why no operation replaces it. |

Exactly one of `replaced_by` and `no_replacement` is present. Keys are written in the order above.

A retired operation's folder holds `operation-contract/operation-contract.json`, byte for byte as it was last live, `execution-identity.json` and the six cards, reduced to the retirement statement ([cards.md](cards.md)); it has no `operation-contract-value-directory.json` and no `operation-contract-value-source.json`. Its `routing-index.json` entry stays as it was. No live operation's value-source file names it ([../value-source-format.md](../value-source-format.md)).

## Invariants

All of these hold today.

- The keys of `ids` are exactly the plane folders at the root, in the order `fabric`, `microsoft-graph`, `onelake`, `power-bi`.
- The id keys of each plane are exactly the numbered folders of that plane, in ascending numeric order: `fabric` 849 ids (1 to 850, with no 227), `power-bi` 290 (1 to 290), `onelake` 82 (1 to 82), `microsoft-graph` 3 (1 to 3).
- `count` equals the total number of ids (849 + 290 + 82 + 3 = 1224), retired ones included: 1,211 are live and 13 retired, all Fabric (`fabric/60`, `61`, `64`, `65`, `165`, `166`, `345`, `346`, `453`, `454`, `455`, `659`, `660`).
- Every entry has `path` and `last_updated`, and a retired one also `retired`, in that order.
- Every `retired` object follows the rules above, its first paragraph under `## What it does` names every `replaced_by` operation, and its folder holds exactly the files above. `tools/check-corpus` enforces this (checks `retirement`, `retired-statement`, `file-set` and `retired-references`).
- Every `path` exists, and the spec it names annotates exactly one operation with that entry's id and plane (`"x-spotultra-spotultra-id": "<id>"` and `x-spotultra-plane` in the in-file spelling). No spec copy annotates two operations with the same plane and id. `tools/check-corpus` enforces the folders, `count` and the existence of every `path` (check `index`) and the annotations (check `source-specs`).
- `path` equals the spec named under "Spec source" in the operation's `evidence.md`.

## What the MCP does with it

The MCP reads the keys of `ids` (planes and ids) and each entry's `retired` object. Nothing else in the file is read.

- `packages/server-core/src/catalog/indexes.ts` (`readInventory`, `inventoryOf`) builds the operation list. For each id the catalog then reads that operation's contract, `what-it-does.md` and `search-terms.md` (`src/catalog/entry.ts`).
- `packages/servers/api-operations/src/composition/inspect.ts` (`corpusContent`) uses the plane keys to choose which folders the install checks out: `index.json`, `routing-index.json`, `value-source-rules.json`, `in-kind-lists.json`, `capability-gaps.json`, `enum/` and one folder per plane key. `corpusRevision` uses the ids and their `retired` objects to preview added, removed and newly retired operations in `corpus check` and `corpus update`.
- `packages/server-core/src/catalog/retired.ts` checks every `retired` object against a closed shape (`config/catalog/retired.json`): `removed_on`, `evidence`, and exactly one of `replaced_by` or `no_replacement`, each replacement in `ids`, not retired and not the operation itself. A malformed object or a bad replacement fails catalog creation (`operation_corpus_invalid`).
- A missing or unreadable file, invalid JSON, a missing `ids`, or an id whose folder lacks its contract, `what-it-does.md` or `search-terms.md` fails catalog creation. At launch this fails server selection (for an unreadable file the error carries `cause: operation_corpus_unreadable`); on install or update it refuses the new commit.
- `generated_at`, `count`, `path`, `last_updated` and any other key are never read. No consumer code checks `count` against `ids`.

## Example

Trimmed to a live operation and the retired one it replaces:

```json
{
  "generated_at": "2026-11-13T00:42:35Z",
  "count": 1224,
  "ids": {
    "fabric": {
      "58": {
        "path": "tools/sources/authoring/domains/actions/domains.json",
        "last_updated": "2026-11-10T22:36:27Z"
      },
      "60": {
        "path": "tools/sources/authoring/domains/actions/domains.json",
        "last_updated": "2026-08-01T23:34:08Z",
        "retired": {
          "removed_on": null,
          "evidence": "Microsoft no longer publishes the preview variant GET /v1/admin/domains/{domainId}?preview=true (Domains_Get_Domain_(preview)). It was published in microsoft/fabric-rest-api-specs at commit 6bc50a0b of 2026-08-25, in admin/swagger.json, and is absent at commit 3f8600f9 of 2026-11-10, as seen in the comparisons of 2026-11-13 and 2026-11-14, so it was removed between those two commits. The released operation at the same method and path, without the preview switch, is still published.",
          "replaced_by": [
            {
              "operation": "fabric/58"
            }
          ]
        }
      }
    }
  }
}
```

## Open questions

- `fabric/227` does not exist: no folder, no index entry, and nothing in the corpus refers to it. `tools/update-operations` lists it as reserved (`corpus.reservedIds` in its `config.json`) and never allocates it, but why the number was withdrawn is not recorded. It is not a retired operation in the sense of the `retired` marker: that marks an operation that is still in the index.
- `generated_at` (2026-11-13T00:42:35Z) equals the latest `last_updated`: `tools/update-operations` moves it forward to the latest `last_updated` when it writes an entry. So it records the latest source change rather than when the file was last generated, and nothing checks it.
- A retired operation's `last_updated` is the time of its source as last refreshed, not of its retirement; the retirement is dated, where it can be, by `removed_on`.
- What `last_updated` measures is not stated. It is the same for every operation of a spec except in 90 specs, where operations of one spec carry different values; it may be per operation or per spec.
