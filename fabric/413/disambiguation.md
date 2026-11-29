---
plane: Fabric
spotultra_id: "413"
operation_id: Items_GetLakehouse
capability: lakehouse/lakehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 413 — Items_GetLakehouse

## Commonly confused with

### Fabric 410 — Items_ListLakehouses

Sibling 410 enumerates every lakehouse in a workspace (GET) rather than returning one already-identified lakehouse's properties.

Choose Fabric 410 when: the full set of lakehouses in a workspace is unknown or needs to be discovered.
Choose this operation when: the ID of the specific lakehouse is already known and only that lakehouse's properties are needed.

### Fabric 411 — Items_CreateLakehouse

Sibling 411 provisions a brand-new lakehouse (POST); it does not read an existing one's properties.

Choose Fabric 411 when: a lakehouse that does not yet exist needs to be provisioned.
Choose this operation when: the properties of an already-existing, already-identified lakehouse are needed.

### Fabric 412 — Items_DeleteLakehouse

Sibling 412 removes the lakehouse (DELETE) rather than reading its properties.

Choose Fabric 412 when: a specific, already-identified lakehouse needs to be removed.
Choose this operation when: that lakehouse's properties need to be checked, not removed.

### Fabric 414 — Items_UpdateLakehouse

Sibling 414 changes the lakehouse's display name or description (PATCH) rather than only reading its current properties.

Choose Fabric 414 when: a lakehouse's display name or description needs to change.
Choose this operation when: a lakehouse's current properties need to be read without changing anything.

### Fabric 415 — Items_GetLakehouseDefinition

Sibling 415 retrieves the lakehouse's full definition payload — its underlying part files (POST getDefinition) — not the summary property record this operation returns.

Choose Fabric 415 when: the complete definition payload of a specific lakehouse is needed.
Choose this operation when: only the summary properties of a specific lakehouse are needed.

### Fabric 427 — Items_UpdateLakehouseDefinition

Sibling 427 overwrites the lakehouse's full definition payload (POST updateDefinition); it does not read the lakehouse's summary properties.

Choose Fabric 427 when: the complete definition of a specific lakehouse needs to be overwritten.
Choose this operation when: only the current summary properties of a specific lakehouse need to be read.
