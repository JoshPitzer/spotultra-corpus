---
plane: Fabric
spotultra_id: "827"
operation_id: Items_BulkImportItemDefinitions
capability: fabric-items/bulk/import-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkImportDefinitions
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 827 — Items_BulkImportItemDefinitions

## Use this when

- I have definitions exported from one workspace and want to create or update the same items in another workspace.
- I want to deploy many items to a workspace in one call instead of creating or updating each item separately.
- I want imported items without a logical id to update existing items of the same name and type rather than fail as duplicates.
- I want a deployment plan item to control the order of the import and run its pre- and post-deployment actions (beta).
- I used the beta bulk import with `beta=true` and want the released operation instead.
