# execution-identity.json

Records which kind of Microsoft Entra identity may call an operation (a signed-in user, an application, or either) and the source statements that establish it.

Every operation has a `{plane}/{id}/execution-identity.json` file. The [operation updater](../../CONTRIBUTING.md) writes the identity and derives delegated scopes when adding or refreshing an operation. Retired operations keep their existing files.

## Keys

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"operation-execution-identity"`. |
| `plane` | string | `Fabric`, `PowerBI`, `OneLake`, `Kusto` or `Graph`. |
| `spotultra_id` | string | The operation number; equals the folder name. |
| `operation` | string | The contract's `operation` name. |
| `execution_identity` | string | `either` (1,060), `delegated_only` (236: a signed-in user only) or `application_only` (6: a service principal or managed identity only). |
| `authority` | array | Optional. The statements the value rests on; 1 or 2 entries. Present in 1,252 files. |
| `authority[].source` | string | Where the statement comes from, normally the source spec path in this repository. |
| `authority[].source_locator` | string | Where in the source: a JSON path into the spec plus the section, for example `paths["/v1.0/myorg/datasets/{datasetId}"]["delete"].description § "## Required Scope"`. |
| `authority[].statement` | string | The quoted source text. |
| `delegated_scopes` | object | Required for live operations. See [operation permissions](operation-permissions.md) for the group and condition rules. |

Keys appear in the order above. Run `node tools/permissions/cli.mjs build` after changing the inputs to the scope rules and `node tools/permissions/cli.mjs check` to verify the result.

## Invariants

All of these hold today.

- `plane`, `spotultra_id`, `operation` and `execution_identity` equal the contract's. `tools/check-corpus` enforces this: `plane` and `spotultra_id` must match the folder in both files (check `documents`), and `operation` and `execution_identity` must equal the contract's (check `execution-identity`).
- 1,211 of the 1,297 `authority` entries cite the same spec as the operation's `index.json` `path`.
- Every `authority[].statement` whose `source` is a spec path in this repository occurs in that spec. `tools/card-sources` enforces this (`node tools/card-sources/cli.mjs check`, check `authority-statements`).

## What the MCP does with it

MCP reads the calling identity from the operation contract. At catalog load it checks the identity document against that contract and attaches the delegated scope declaration to the live operation. Scope groups inform permission diagnostics and optional directory lookups. MCP skips retired identities.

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
  ],
  "delegated_scopes": {
    "kind": "required",
    "all_of": [
      {
        "any_of": [
          "Dataset.ReadWrite.All"
        ]
      }
    ]
  }
}
```

## Open questions

- 50 files have no `authority`: `fabric/675`, `678` to `704`, `706` to `711`, `716` to `728` and `928`, and `power-bi/289`, `power-bi/290`. What their `execution_identity` rests on is not recorded here.
- 86 `authority[].source` values are not paths in this repository: all 85 OneLake files cite a documentation page that is not held here, and the second entry of `power-bi/187` has the source `corpus`: its `delegated_only` is a fail-closed restriction the corpus sets, stated in the entry. Only the statement text is available for these. The spec `power-bi/187` was written from does not support `delegated_only` by itself: its `## Required Scope` section is empty and it states no identity.
