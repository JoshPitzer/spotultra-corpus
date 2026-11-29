---
plane: Fabric
spotultra_id: "412"
operation_id: Items_DeleteLakehouse
capability: lakehouse/lakehouse/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 412 — Items_DeleteLakehouse

## Commonly confused with

### Fabric 410 — Items_ListLakehouses

Sibling 410 only enumerates the lakehouses in a workspace (GET); it removes nothing.

Choose Fabric 410 when: the set of lakehouses in a workspace needs to be discovered.
Choose this operation when: a specific, already-identified lakehouse needs to be removed.

### Fabric 411 — Items_CreateLakehouse

Sibling 411 provisions a brand-new lakehouse (POST), the opposite of removing one.

Choose Fabric 411 when: a new lakehouse needs to be provisioned.
Choose this operation when: an already-existing lakehouse needs to be removed.

### Fabric 413 — Items_GetLakehouse

Sibling 413 only reads a lakehouse's properties (GET); it does not remove the lakehouse.

Choose Fabric 413 when: the properties of a specific lakehouse need to be checked, not removed.
Choose this operation when: that lakehouse needs to be deleted.

### Fabric 414 — Items_UpdateLakehouse

Sibling 414 changes a lakehouse's display name or description (PATCH) while leaving the lakehouse itself in place.

Choose Fabric 414 when: a lakehouse should be renamed or re-described, not removed.
Choose this operation when: the lakehouse itself should no longer exist.

### Fabric 415 — Items_GetLakehouseDefinition

Sibling 415 retrieves a lakehouse's full definition payload (POST getDefinition); it leaves the lakehouse in place.

Choose Fabric 415 when: the definition of a specific lakehouse needs to be read.
Choose this operation when: that lakehouse needs to be removed entirely.

### Fabric 427 — Items_UpdateLakehouseDefinition

Sibling 427 overwrites a lakehouse's definition payload (POST updateDefinition); the lakehouse continues to exist afterward.

Choose Fabric 427 when: a lakehouse's definition needs to be replaced while the lakehouse itself continues to exist.
Choose this operation when: the lakehouse itself needs to be removed.
