---
plane: Fabric
spotultra_id: "826"
operation_id: Items_BulkExportItemDefinitions
capability: fabric-items/bulk/export-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkExportDefinitions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 826 — Items_BulkExportItemDefinitions

## Use this when

- I want to back up the definitions of every supported item in a workspace in one call.
- I need the definitions of a specific set of items without calling each item's get-definition operation separately.
- I am copying a workspace's content to another workspace and want an export that the bulk import can take.
- I want to put a workspace's item definitions under my own version control or review.
- I used the beta bulk export with `beta=true` and want the released operation instead.
