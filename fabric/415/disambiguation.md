---
plane: Fabric
spotultra_id: "415"
operation_id: Items_GetLakehouseDefinition
capability: lakehouse/lakehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 415 — Items_GetLakehouseDefinition

## Commonly confused with

### Fabric 410 — Items_ListLakehouses

Sibling 410 enumerates the summary properties of every lakehouse in a workspace (GET); it does not return any single lakehouse's full definition payload.

Choose Fabric 410 when: only the summary properties of every lakehouse in the workspace are needed.
Choose this operation when: the complete definition payload of one specific lakehouse is needed.

### Fabric 411 — Items_CreateLakehouse

Sibling 411 provisions a brand-new lakehouse (POST), optionally seeded with a definition supplied by the caller; it does not read an existing lakehouse's definition.

Choose Fabric 411 when: a new lakehouse — optionally seeded with its own definition — needs to be created.
Choose this operation when: the definition of an already-existing lakehouse needs to be read.

### Fabric 412 — Items_DeleteLakehouse

Sibling 412 removes the lakehouse entirely (DELETE); it returns nothing about the lakehouse's configuration.

Choose Fabric 412 when: a specific lakehouse needs to be removed entirely.
Choose this operation when: the definition of a specific lakehouse needs to be read.

### Fabric 413 — Items_GetLakehouse

Sibling 413 returns only the lakehouse's summary properties (GET) — display name, description, OneLake paths — not the underlying part files that make up its definition.

Choose Fabric 413 when: only the summary properties of a specific lakehouse are needed.
Choose this operation when: the complete definition payload of a specific lakehouse is needed.

### Fabric 414 — Items_UpdateLakehouse

Sibling 414 changes the lakehouse's display name or description (PATCH); it neither reads nor changes the lakehouse's definition.

Choose Fabric 414 when: only the lakehouse's display name or description needs to change.
Choose this operation when: the complete definition payload of a specific lakehouse is needed.

### Fabric 427 — Items_UpdateLakehouseDefinition

Sibling 427 overwrites the lakehouse's definition payload (POST updateDefinition), the write counterpart of this read.

Choose Fabric 427 when: the complete definition of a specific lakehouse needs to be overwritten.
Choose this operation when: the complete definition of a specific lakehouse needs to be read, not changed.
