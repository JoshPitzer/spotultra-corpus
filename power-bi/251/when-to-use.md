---
plane: PowerBI
spotultra_id: "251"
operation_id: Imports_GetImport
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/imports/{importId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 251 — Imports_GetImport

## Use this when

- You already know an import's ID in your own My Workspace and want to check its current status.
- You're polling an in-progress import in My Workspace until its `importState` becomes `Succeeded` or `Failed`.
- You need the error code and details for one specific failed import you submitted to My Workspace.
- You want the dataset or report IDs produced by one particular completed import in My Workspace.
