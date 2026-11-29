---
plane: Fabric
spotultra_id: "509"
operation_id: Items_CreateNotebook
capability: notebook/notebook/create
method: POST
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 509 — Items_CreateNotebook

## Commonly confused with

### Fabric 508 — Items_ListNotebooks

This sibling lists the notebooks that already exist in a workspace rather than creating a new one.

Choose Fabric 508 when: the goal is to see which notebooks already exist in a workspace.
Choose this operation when: the goal is to bring a new notebook into existence.

### Fabric 510 — Items_DeleteNotebook

This sibling removes an existing notebook from a workspace, the inverse of creation.

Choose Fabric 510 when: an existing notebook needs to be removed.
Choose this operation when: a new notebook needs to be added.

### Fabric 511 — Items_GetNotebook

This sibling retrieves the properties of an existing, already-identified notebook rather than creating a new one.

Choose Fabric 511 when: a notebook already exists and its current properties need to be read.
Choose this operation when: the notebook doesn't exist yet and needs to be created.

### Fabric 512 — Items_UpdateNotebook

This sibling changes the display name or description of an existing notebook rather than creating a new item.

Choose Fabric 512 when: an already-existing notebook's metadata needs to change.
Choose this operation when: a new notebook needs to be created from scratch.

### Fabric 513 — Items_GetNotebookDefinition

This sibling retrieves the definition (cells and code) of an existing, already-identified notebook rather than creating a new one.

Choose Fabric 513 when: the content of an already-existing notebook needs to be read.
Choose this operation when: a new notebook item needs to be created, whether or not it's seeded with a definition.

### Fabric 519 — Items_UpdateNotebookDefinition

This sibling replaces the definition of an existing, already-identified notebook rather than creating a new item.

Choose Fabric 519 when: an existing notebook's content needs to be overwritten.
Choose this operation when: the notebook doesn't exist yet and needs to be created, optionally with an initial definition.
