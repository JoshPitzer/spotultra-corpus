---
plane: Fabric
spotultra_id: "826"
operation_id: Items_BulkExportItemDefinitions
capability: fabric-items/bulk/export-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkExportDefinitions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 826 — Items_BulkExportItemDefinitions

## Commonly confused with

### Fabric 345 — Items_Bulk_Export_Item_Definitions_(beta)

fabric/345 is the earlier beta of this same export, called with `beta=true`. Microsoft no longer publishes it, but it remains in the corpus; this operation is its released successor and needs no beta flag.

Choose Fabric 345 when: you are maintaining an integration that still calls the beta export with `beta=true`.

### Fabric 365 — Items_GetItemDefinition

fabric/365 returns the definition of one item; this operation returns the definitions of many items in a single call.

Choose Fabric 365 when: you need the definition of just one item.

### Fabric 827 — Items_BulkImportItemDefinitions

fabric/827 goes the other way: it imports definition parts into a workspace, creating or updating items.

Choose Fabric 827 when: you already have definitions and need to write them into a workspace.

### Fabric 347 — Items_BulkMoveItems

fabric/347 moves items between folders in a workspace; it does not read their definitions.

Choose Fabric 347 when: you need to reorganise items into folders.
