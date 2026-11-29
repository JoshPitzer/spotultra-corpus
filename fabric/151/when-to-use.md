---
plane: Fabric
spotultra_id: "151"
operation_id: Items_UpdateAppBackend
capability: apps/app-backends/update
method: PATCH
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 151 — Items_UpdateAppBackend

## Use this when

- An existing AppBackend needs a new display name without recreating it.
- An existing AppBackend's description needs to be corrected or updated.
- A specific, already-identified AppBackend's naming needs to be brought in line with a new convention.
- Only the name and/or description of an AppBackend need to change, with everything else about the item left untouched.
