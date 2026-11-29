---
plane: PowerBI
spotultra_id: "197"
operation_id: Imports_GetImportInGroup
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/imports/{importId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 197 — Imports_GetImportInGroup

## Use this when

- You already know an import's ID in a specific workspace and want to check its current status.
- You're polling an in-progress import in a named workspace until its `importState` becomes `Succeeded` or `Failed`.
- You need the error code and details for one specific failed import in a specific workspace.
- You want the dataset or report IDs produced by one particular completed import in a named workspace.
