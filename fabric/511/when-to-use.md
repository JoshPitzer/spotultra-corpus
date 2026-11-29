---
plane: Fabric
spotultra_id: "511"
operation_id: Items_GetNotebook
capability: notebook/notebook/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 511 — Items_GetNotebook

## Use this when

- You already know a notebook's ID and want to confirm its current display name, description, or sensitivity label.
- You need to check whether a specific notebook still exists before acting on it further.
- You want to look up the workspace and folder a specific notebook belongs to.
- You're refreshing cached metadata for one notebook you're already tracking, without re-listing the whole workspace.
- You need a notebook's applied tags for a governance or reporting check.
