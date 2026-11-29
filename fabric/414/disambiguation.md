---
plane: Fabric
spotultra_id: "414"
operation_id: Items_UpdateLakehouse
capability: lakehouse/lakehouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 414 — Items_UpdateLakehouse

## Commonly confused with

### Fabric 410 — Items_ListLakehouses

Sibling 410 only enumerates the lakehouses in a workspace (GET); it changes nothing about any of them.

Choose Fabric 410 when: the goal is to see what lakehouses exist, not to change one.
Choose this operation when: a specific lakehouse's display name or description needs to change.

### Fabric 411 — Items_CreateLakehouse

Sibling 411 provisions a brand-new lakehouse (POST); it does not modify an existing one.

Choose Fabric 411 when: the lakehouse does not exist yet and needs to be provisioned.
Choose this operation when: an already-existing lakehouse's display name or description needs to change.

### Fabric 412 — Items_DeleteLakehouse

Sibling 412 removes the lakehouse entirely (DELETE) rather than changing its properties.

Choose Fabric 412 when: the lakehouse itself should no longer exist.
Choose this operation when: a lakehouse should be renamed or re-described, not removed.

### Fabric 413 — Items_GetLakehouse

Sibling 413 only reads a lakehouse's current properties (GET); it makes no change.

Choose Fabric 413 when: a lakehouse's current properties need to be read without changing anything.
Choose this operation when: a lakehouse's display name or description needs to change.

### Fabric 415 — Items_GetLakehouseDefinition

Sibling 415 retrieves the lakehouse's full definition payload (POST getDefinition); it does not change the display name or description.

Choose Fabric 415 when: the complete definition payload of a specific lakehouse is needed.
Choose this operation when: only the lakehouse's display name or description needs to change.

### Fabric 427 — Items_UpdateLakehouseDefinition

Sibling 427 overwrites the lakehouse's full definition payload — its shortcuts, schema settings, and access roles (POST updateDefinition) — a different and larger scope of change than the display name or description this operation updates.

Choose Fabric 427 when: the lakehouse's underlying definition — shortcuts, metadata, or access roles — needs to be overwritten.
Choose this operation when: only the lakehouse's display name or description needs to change.
