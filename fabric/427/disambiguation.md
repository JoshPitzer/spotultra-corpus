---
plane: Fabric
spotultra_id: "427"
operation_id: Items_UpdateLakehouseDefinition
capability: lakehouse/lakehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 427 — Items_UpdateLakehouseDefinition

## Commonly confused with

### Fabric 410 — Items_ListLakehouses

Sibling 410 only enumerates the summary properties of every lakehouse in a workspace (GET); it changes nothing and does not touch any lakehouse's definition.

Choose Fabric 410 when: the goal is to see what lakehouses exist in the workspace, not to change any of them.
Choose this operation when: the complete definition of one specific lakehouse needs to be overwritten.

### Fabric 411 — Items_CreateLakehouse

Sibling 411 provisions a brand-new lakehouse (POST), optionally seeded with a definition; it requires no existing lakehouse and cannot overwrite one.

Choose Fabric 411 when: the lakehouse itself does not exist yet and must first be created.
Choose this operation when: the definition of an already-existing lakehouse needs to be overwritten.

### Fabric 412 — Items_DeleteLakehouse

Sibling 412 removes the lakehouse entirely (DELETE); the lakehouse does not exist afterward, so there's nothing left to define.

Choose Fabric 412 when: the lakehouse itself needs to be removed.
Choose this operation when: a lakehouse's definition needs to be replaced while the lakehouse itself continues to exist.

### Fabric 413 — Items_GetLakehouse

Sibling 413 only reads a lakehouse's summary properties (GET) — display name, description, OneLake paths — and cannot change its underlying definition.

Choose Fabric 413 when: only the current summary properties of a specific lakehouse need to be read.
Choose this operation when: the complete definition of a specific lakehouse needs to be overwritten.

### Fabric 414 — Items_UpdateLakehouse

Sibling 414 changes only the lakehouse's display name or description (PATCH); it does not touch shortcuts, data access roles, or other definition content.

Choose Fabric 414 when: only the lakehouse's display name or description needs to change.
Choose this operation when: the lakehouse's underlying definition — shortcuts, metadata, or access roles — needs to be overwritten.

### Fabric 415 — Items_GetLakehouseDefinition

Sibling 415 reads the lakehouse's current definition (POST getDefinition); it is the read counterpart of this write.

Choose Fabric 415 when: the complete definition of a specific lakehouse needs to be read, not changed.
Choose this operation when: the complete definition of a specific lakehouse needs to be overwritten.
