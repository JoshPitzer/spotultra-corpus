---
plane: Fabric
spotultra_id: "411"
operation_id: Items_CreateLakehouse
capability: lakehouse/lakehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 411 — Items_CreateLakehouse

## Commonly confused with

### Fabric 410 — Items_ListLakehouses

Sibling 410 only reads and enumerates the lakehouses that already exist in a workspace (GET); it never provisions anything new.

Choose Fabric 410 when: the existing lakehouses in a workspace need to be enumerated.
Choose this operation when: a new lakehouse needs to be provisioned in the workspace.

### Fabric 412 — Items_DeleteLakehouse

Sibling 412 removes an already-existing lakehouse from a workspace (DELETE), the opposite effect of provisioning one.

Choose Fabric 412 when: a specific, already-existing lakehouse needs to be removed.
Choose this operation when: a new lakehouse needs to be provisioned.

### Fabric 413 — Items_GetLakehouse

Sibling 413 only reads the properties of one already-existing lakehouse (GET); it creates nothing.

Choose Fabric 413 when: the properties of an already-existing, already-identified lakehouse are needed.
Choose this operation when: a lakehouse that does not yet exist needs to be provisioned.

### Fabric 414 — Items_UpdateLakehouse

Sibling 414 changes the display name or description of an already-existing lakehouse (PATCH); it does not bring a new lakehouse into being.

Choose Fabric 414 when: an already-existing lakehouse's display name or description needs to change.
Choose this operation when: the lakehouse does not exist yet and needs to be provisioned.

### Fabric 415 — Items_GetLakehouseDefinition

Sibling 415 retrieves the definition payload of an already-existing lakehouse (POST getDefinition); it does not create a lakehouse.

Choose Fabric 415 when: the definition of an already-existing lakehouse needs to be read.
Choose this operation when: a new lakehouse — optionally seeded with its own definition — needs to be created.

### Fabric 427 — Items_UpdateLakehouseDefinition

Sibling 427 overwrites the definition of an already-existing lakehouse (POST updateDefinition); it requires the lakehouse to already exist.

Choose Fabric 427 when: the definition of an already-existing lakehouse needs to be overwritten.
Choose this operation when: the lakehouse itself does not exist yet and must first be created.
