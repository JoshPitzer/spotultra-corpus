---
plane: Fabric
spotultra_id: "519"
operation_id: Items_UpdateNotebookDefinition
capability: notebook/notebook/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 519 — Items_UpdateNotebookDefinition

## Commonly confused with

### Fabric 508 — Items_ListNotebooks

This sibling lists the notebooks in a workspace rather than changing one's content.

Choose Fabric 508 when: the goal is to see which notebooks exist in a workspace.
Choose this operation when: an already-identified notebook's content needs to be replaced.

### Fabric 509 — Items_CreateNotebook

This sibling brings a brand-new notebook into existence rather than replacing an existing one's content.

Choose Fabric 509 when: the notebook doesn't exist yet and needs to be created.
Choose this operation when: the notebook already exists and its content needs to be overwritten.

### Fabric 510 — Items_DeleteNotebook

This sibling removes a notebook rather than replacing its content.

Choose Fabric 510 when: the notebook should no longer exist in the workspace.
Choose this operation when: the notebook should keep existing, with new content in place of the old.

### Fabric 511 — Items_GetNotebook

This sibling retrieves the notebook's basic properties rather than replacing the definition.

Choose Fabric 511 when: only the notebook's name, description, or other basic properties need to be read.
Choose this operation when: the notebook's content needs to be replaced.

### Fabric 512 — Items_UpdateNotebook

This sibling writes changes to the notebook's basic metadata (display name, description) rather than its full definition.

Choose Fabric 512 when: only the notebook's display name or description needs to change.
Choose this operation when: the notebook's cells and code need to be replaced.

### Fabric 513 — Items_GetNotebookDefinition

This sibling reads the notebook's current definition without changing it.

Choose Fabric 513 when: the notebook's current content needs to be read, for example to inspect it or use as a basis for a later change.
Choose this operation when: the notebook's content needs to be overwritten with new content.
