---
plane: Fabric
spotultra_id: "410"
operation_id: Items_ListLakehouses
capability: lakehouse/lakehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 410 — Items_ListLakehouses

## Commonly confused with

### Fabric 411 — Items_CreateLakehouse

Sibling 411 provisions a brand-new lakehouse item in a workspace (POST); it does not return the existing lakehouses in the workspace.

Choose Fabric 411 when: a new lakehouse needs to be provisioned in the workspace.
Choose this operation when: the existing lakehouses in a workspace need to be enumerated.

### Fabric 412 — Items_DeleteLakehouse

Sibling 412 removes one already-identified lakehouse from a workspace (DELETE) rather than enumerating what's there.

Choose Fabric 412 when: a specific lakehouse, already identified by ID, needs to be removed.
Choose this operation when: the set of lakehouses in the workspace needs to be discovered or enumerated.

### Fabric 413 — Items_GetLakehouse

Sibling 413 retrieves the properties of one lakehouse already identified by its ID (GET), rather than every lakehouse in the workspace.

Choose Fabric 413 when: the ID of the specific lakehouse is already known and only that lakehouse's properties are needed.
Choose this operation when: the full set of lakehouses in the workspace is unknown or needs to be discovered.

### Fabric 414 — Items_UpdateLakehouse

Sibling 414 changes the display name or description of one already-identified lakehouse (PATCH); it does not enumerate lakehouses.

Choose Fabric 414 when: a specific lakehouse's display name or description needs to change.
Choose this operation when: the goal is to see what lakehouses exist, not to change one.

### Fabric 415 — Items_GetLakehouseDefinition

Sibling 415 retrieves the full definition payload — the underlying part files — of one already-identified lakehouse (POST getDefinition), not the summary list of lakehouses in a workspace.

Choose Fabric 415 when: the complete definition payload of one specific lakehouse is needed.
Choose this operation when: only the summary properties of every lakehouse in the workspace are needed.

### Fabric 427 — Items_UpdateLakehouseDefinition

Sibling 427 overwrites the full definition payload of one already-identified lakehouse (POST updateDefinition); it does not enumerate or read lakehouses.

Choose Fabric 427 when: the complete definition of one specific lakehouse needs to be overwritten.
Choose this operation when: the goal is to see what lakehouses exist in the workspace, not to change any of them.
