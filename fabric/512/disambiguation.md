---
plane: Fabric
spotultra_id: "512"
operation_id: Items_UpdateNotebook
capability: notebook/notebook/update
method: PATCH
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 512 — Items_UpdateNotebook

## Commonly confused with

### Fabric 508 — Items_ListNotebooks

This sibling returns every notebook in a workspace rather than updating one.

Choose Fabric 508 when: the goal is to see which notebooks exist, for instance to find the one to update.
Choose this operation when: a specific, already-identified notebook's display name or description needs to change.

### Fabric 509 — Items_CreateNotebook

This sibling brings a brand-new notebook into existence rather than modifying one that already exists.

Choose Fabric 509 when: the notebook doesn't exist yet.
Choose this operation when: the notebook already exists and only its display name or description needs to change.

### Fabric 510 — Items_DeleteNotebook

This sibling permanently or soft-deletes a notebook rather than changing its properties.

Choose Fabric 510 when: the notebook should no longer exist in the workspace.
Choose this operation when: the notebook should keep existing, just with a different name or description.

### Fabric 511 — Items_GetNotebook

This sibling only reads a notebook's current properties rather than changing them.

Choose Fabric 511 when: the notebook's current display name or description only needs to be read.
Choose this operation when: the notebook's display name or description needs to be changed.

### Fabric 513 — Items_GetNotebookDefinition

This sibling retrieves a notebook's definition payload (its cells and code) rather than changing its basic metadata; this operation's fields (`displayName`, `description`) never cover cell content, which is a separate resource this sibling reads.

Choose Fabric 513 when: the notebook's content needs to be read, not its display name or description.
Choose this operation when: only the notebook's display name or description needs to change.

### Fabric 519 — Items_UpdateNotebookDefinition

This sibling replaces a notebook's full definition payload (cells and code) rather than its basic metadata.

Choose Fabric 519 when: the notebook's content needs to be overwritten.
Choose this operation when: only the notebook's display name or description needs to change, not its content.
