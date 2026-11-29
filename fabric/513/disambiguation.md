---
plane: Fabric
spotultra_id: "513"
operation_id: Items_GetNotebookDefinition
capability: notebook/notebook/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 513 — Items_GetNotebookDefinition

## Commonly confused with

### Fabric 508 — Items_ListNotebooks

This sibling returns the basic properties of every notebook in a workspace rather than one notebook's content.

Choose Fabric 508 when: the goal is to see which notebooks exist in a workspace.
Choose this operation when: the actual cells and code of one already-identified notebook need to be read.

### Fabric 509 — Items_CreateNotebook

This sibling creates a new notebook rather than reading an existing one's content.

Choose Fabric 509 when: a new notebook needs to be created, whether or not it's seeded with a definition.
Choose this operation when: an existing notebook's content needs to be read.

### Fabric 510 — Items_DeleteNotebook

This sibling removes a notebook rather than reading it.

Choose Fabric 510 when: the notebook should be removed from the workspace.
Choose this operation when: the notebook's content should be read.

### Fabric 511 — Items_GetNotebook

This sibling retrieves the notebook's basic properties and metadata (name, description, folder, sensitivity label) rather than its full definition payload.

Choose Fabric 511 when: only the notebook's name, description, or other basic properties are needed.
Choose this operation when: the actual cells and code inside the notebook need to be read.

### Fabric 512 — Items_UpdateNotebook

This sibling writes changes to the notebook's basic metadata (display name, description) rather than reading its definition.

Choose Fabric 512 when: the notebook's display name or description needs to change.
Choose this operation when: the notebook's current content needs to be read, not its metadata changed.

### Fabric 519 — Items_UpdateNotebookDefinition

This sibling writes a new definition to the notebook rather than reading the current one.

Choose Fabric 519 when: the notebook's content needs to be replaced.
Choose this operation when: the notebook's current content needs to be read, not replaced.
