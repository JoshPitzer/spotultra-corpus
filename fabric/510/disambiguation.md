---
plane: Fabric
spotultra_id: "510"
operation_id: Items_DeleteNotebook
capability: notebook/notebook/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 510 — Items_DeleteNotebook

## Commonly confused with

### Fabric 508 — Items_ListNotebooks

This sibling enumerates the notebooks that exist in a workspace rather than removing one.

Choose Fabric 508 when: the goal is to see which notebooks exist, for instance to find the one to delete.
Choose this operation when: a specific, already-identified notebook needs to be removed.

### Fabric 509 — Items_CreateNotebook

This sibling adds a new notebook to a workspace, the inverse of this delete.

Choose Fabric 509 when: a new notebook needs to be brought into existence.
Choose this operation when: an existing notebook needs to be removed.

### Fabric 511 — Items_GetNotebook

This sibling reads a notebook's properties without removing it.

Choose Fabric 511 when: the notebook should be inspected, not removed.
Choose this operation when: the notebook should be removed from the workspace.

### Fabric 512 — Items_UpdateNotebook

This sibling changes a notebook's display name or description in place, leaving the notebook itself intact.

Choose Fabric 512 when: the notebook should keep existing but with different metadata.
Choose this operation when: the notebook should no longer exist in the workspace.

### Fabric 513 — Items_GetNotebookDefinition

This sibling retrieves the definition payload of a notebook rather than deleting the item.

Choose Fabric 513 when: the notebook's content needs to be read, for example before deciding whether to remove it.
Choose this operation when: the decision has already been made to remove the notebook.

### Fabric 519 — Items_UpdateNotebookDefinition

This sibling replaces the definition payload of a notebook rather than deleting the item.

Choose Fabric 519 when: the notebook should keep existing but with different content.
Choose this operation when: the notebook itself should be removed from the workspace.
