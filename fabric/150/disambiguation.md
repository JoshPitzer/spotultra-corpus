---
plane: Fabric
spotultra_id: "150"
operation_id: Items_GetAppBackend
capability: apps/app-backends/get
method: GET
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 150 — Items_GetAppBackend

## Commonly confused with

### Fabric 147 — Items_ListAppBackends

This id retrieves one specific, already-identified AppBackend (GET); sibling 147 (list) enumerates every AppBackend in a workspace (GET).

Choose Fabric 147 when: the AppBackend to look at hasn't been identified yet and the full set needs to be browsed.
Choose this operation when: a specific AppBackend's ID is already known and only that item's details are needed.

### Fabric 148 — Items_CreateAppBackend

This id retrieves an already-existing AppBackend (GET) and changes nothing; sibling 148 (create) brings a brand-new AppBackend into existence (POST).

Choose Fabric 148 when: the AppBackend doesn't exist yet and needs to be created.
Choose this operation when: the AppBackend already exists and its current properties need to be read.

### Fabric 149 — Items_DeleteAppBackend

This id retrieves an AppBackend's properties without changing anything (GET); sibling 149 (delete) permanently removes that item (DELETE).

Choose Fabric 149 when: the AppBackend needs to be permanently removed.
Choose this operation when: the AppBackend's details need to be read without affecting it.

### Fabric 151 — Items_UpdateAppBackend

This id retrieves an AppBackend's properties and changes nothing (GET); sibling 151 (update) changes that item's display name or description (PATCH).

Choose Fabric 151 when: an AppBackend's name or description needs to change.
Choose this operation when: only the AppBackend's current properties need to be read, with no change made.
