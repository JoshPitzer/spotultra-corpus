---
plane: PowerBI
spotultra_id: "194"
operation_id: Imports_GetImportsInGroup
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 194 — Imports_GetImportsInGroup

## Use this when

- You want to check the status of file imports (pbix, Excel, JSON, RDL) submitted to a specific team or shared workspace.
- You need to see whether a recent .pbix upload to a named workspace succeeded, failed, or is still publishing.
- You're auditing what content has been imported into a specific workspace over time.
- You need the dataset or report IDs that resulted from a successful import into a named workspace.
- You want to check an import's error details after a failed upload to a specific workspace.
