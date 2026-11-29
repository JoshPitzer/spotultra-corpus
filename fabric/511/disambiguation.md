---
plane: Fabric
spotultra_id: "511"
operation_id: Items_GetNotebook
capability: notebook/notebook/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 511 — Items_GetNotebook

## Commonly confused with

### Fabric 508 — Items_ListNotebooks

This sibling returns every notebook in a workspace rather than one specific notebook.

Choose Fabric 508 when: the notebook's ID isn't known yet, or all notebooks in a workspace need to be seen at once.
Choose this operation when: the notebook's ID is already known and only that one notebook's properties are needed.

### Fabric 509 — Items_CreateNotebook

This sibling creates a new notebook rather than reading an existing one.

Choose Fabric 509 when: the notebook doesn't exist yet and needs to be created.
Choose this operation when: the notebook already exists and its current properties need to be read.

### Fabric 510 — Items_DeleteNotebook

This sibling removes a notebook rather than reading it.

Choose Fabric 510 when: the notebook should be removed from the workspace.
Choose this operation when: the notebook should be inspected, not removed.

### Fabric 512 — Items_UpdateNotebook

This sibling changes a notebook's display name or description rather than only reading them.

Choose Fabric 512 when: the notebook's metadata needs to change.
Choose this operation when: the notebook's current metadata only needs to be read, not changed.

### Fabric 513 — Items_GetNotebookDefinition

This sibling retrieves the notebook's full definition payload — its cells and code — a different, larger, more detailed resource than the basic properties this operation returns.

Choose Fabric 513 when: the actual content of the notebook (cells and code) needs to be read.
Choose this operation when: only the notebook's basic properties (name, description, folder, sensitivity label) are needed, not its content.

### Fabric 519 — Items_UpdateNotebookDefinition

This sibling writes changes to the notebook's definition rather than reading its basic properties.

Choose Fabric 519 when: the notebook's content needs to be overwritten.
Choose this operation when: only the current basic properties of the notebook need to be read.
