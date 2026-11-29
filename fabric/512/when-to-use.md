---
plane: Fabric
spotultra_id: "512"
operation_id: Items_UpdateNotebook
capability: notebook/notebook/update
method: PATCH
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 512 — Items_UpdateNotebook

## Use this when

- You need to rename an existing notebook.
- You want to update or correct the description on a notebook you already know the ID of.
- You're standardizing naming conventions across notebooks in a workspace and need to rename them one at a time.
- You want to change a notebook's display name or description without touching its cells or code.
