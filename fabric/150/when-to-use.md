---
plane: Fabric
spotultra_id: "150"
operation_id: Items_GetAppBackend
capability: apps/app-backends/get
method: GET
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 150 — Items_GetAppBackend

## Use this when

- The current properties of one specific, already-identified AppBackend need to be checked.
- It needs to be confirmed that a particular AppBackend still exists before acting on it.
- An AppBackend's display name, description, or folder placement needs to be read before deciding whether to change it.
- A single AppBackend's details need to be refreshed after a create or update call, using the item's own ID.
