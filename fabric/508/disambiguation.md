---
plane: Fabric
spotultra_id: "508"
operation_id: Items_ListNotebooks
capability: notebook/notebook/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 508 — Items_ListNotebooks

## Commonly confused with

### Fabric 509 — Items_CreateNotebook

This sibling creates a new notebook item in the workspace rather than enumerating notebooks that already exist.

Choose Fabric 509 when: the goal is to bring a new notebook into existence in a workspace.
Choose this operation when: the goal is to see the notebooks that already exist in a workspace.

### Fabric 510 — Items_DeleteNotebook

This sibling permanently or soft-deletes one specific notebook rather than returning a list of notebooks.

Choose Fabric 510 when: a specific, already-identified notebook needs to be removed from a workspace.
Choose this operation when: the goal is to see which notebooks exist, not remove one.

### Fabric 511 — Items_GetNotebook

This sibling retrieves the properties of one specific notebook, identified by its notebook ID, rather than every notebook in the workspace.

Choose Fabric 511 when: the notebook's ID is already known and only that notebook's properties are needed.
Choose this operation when: the notebook's ID isn't known yet, or the goal is to see all notebooks in the workspace at once.

### Fabric 512 — Items_UpdateNotebook

This sibling changes the display name or description of one specific, already-identified notebook rather than listing notebooks.

Choose Fabric 512 when: a specific notebook's metadata needs to change.
Choose this operation when: the goal is to enumerate notebooks, not modify one.

### Fabric 513 — Items_GetNotebookDefinition

This sibling retrieves the full definition payload (the notebook's cells and code) for one specific notebook, a much larger and more detailed resource than the basic properties returned by a list.

Choose Fabric 513 when: the actual notebook content — its cells and code — needs to be read for one already-identified notebook.
Choose this operation when: only the basic properties of the notebooks in a workspace are needed, not their content.

### Fabric 519 — Items_UpdateNotebookDefinition

This sibling replaces the full definition payload of one specific, already-identified notebook rather than listing notebooks.

Choose Fabric 519 when: a specific notebook's content (cells and code) needs to be overwritten.
Choose this operation when: the goal is to see what notebooks exist, not change one's content.
