# execution-identity.json

Records which kind of Microsoft Entra identity may call an operation (a signed-in user, an application, or either) and the source statements that establish it.

Location: `{plane}/{id}/execution-identity.json`, one per operation (1,224), retired operations included: a retired operation keeps its file as it was. Maintained by `tools/update-operations` (see [CONTRIBUTING.md](../../CONTRIBUTING.md)) and edited by hand where it needs judgement; not a derived file.

## Keys

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"operation-execution-identity"`. |
| `plane` | string | `Fabric`, `PowerBI`, `OneLake` or `Graph`. |
| `spotultra_id` | string | The operation number; equals the folder name. |
| `operation` | string | The contract's `operation` name. |
| `execution_identity` | string | `either` (972), `delegated_only` (243: a signed-in user only) or `application_only` (6: a service principal or managed identity only). |
| `authority` | array | Optional. The statements the value rests on; 1 or 2 entries. Present in 1,172 files. |
| `authority[].source` | string | Where the statement comes from, normally the source spec path in this repository. |
| `authority[].source_locator` | string | Where in the source: a JSON path into the spec plus the section, for example `paths["/v1.0/myorg/datasets/{datasetId}"]["delete"].description § "## Required Scope"`. |
| `authority[].statement` | string | The quoted source text. |

Keys appear in the order above.

## Invariants

All of these hold today.

- `plane`, `spotultra_id`, `operation` and `execution_identity` equal the contract's. `tools/check-corpus` enforces this: `plane` and `spotultra_id` must match the folder in both files (check `documents`), and `operation` and `execution_identity` must equal the contract's (check `execution-identity`).
- 1,134 of the 1,217 `authority` entries cite the same spec as the operation's `index.json` `path`.
- Every `authority[].statement` whose `source` is a spec path in this repository occurs in that spec. `tools/card-sources` enforces this (`node tools/card-sources/cli.mjs check`, check `authority-statements`).

## What the MCP does with it

Nothing. No consumer code reads this file. The catalog lists its path under `documents.execution_identity` in `operation_describe` (from `packages/servers/api-operations/config/shared/corpus.json`), and the file is installed with its plane folder, but its content is never opened.

The MCP takes the execution identity from the contract's own `execution_identity` key (`packages/servers/api-operations/src/catalog/entry.ts` and `src/contracts/loader/document.ts`). A change made only here does not change MCP behaviour.

## Example

`power-bi/92/execution-identity.json`, complete:

```json
{
  "document": "operation-execution-identity",
  "plane": "PowerBI",
  "spotultra_id": "92",
  "operation": "Datasets_DeleteDataset",
  "execution_identity": "delegated_only",
  "authority": [
    {
      "source": "tools/sources/authoring/semantic-models/actions/semantic-model.json",
      "source_locator": "paths[\"/v1.0/myorg/datasets/{datasetId}\"][\"delete\"].description § \"## Required Scope\"",
      "statement": "Dataset.ReadWrite.All <br><br>"
    }
  ]
}
```

## Open questions

- 49 files have no `authority`: `fabric/675`, `678` to `704`, `706` to `711` and `716` to `728`, and `power-bi/289`, `power-bi/290`. What their `execution_identity` rests on is not recorded here.
- 83 `authority[].source` values are not paths in this repository: all 82 OneLake files cite a documentation page that is not held here, and the second entry of `power-bi/187` has the source `corpus`: its `delegated_only` is a fail-closed restriction the corpus sets, stated in the entry. Only the statement text is available for these. The spec `power-bi/187` was written from does not support `delegated_only` by itself: its `## Required Scope` section is empty and it states no identity.
