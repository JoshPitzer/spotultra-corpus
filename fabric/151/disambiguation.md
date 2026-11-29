---
plane: Fabric
spotultra_id: "151"
operation_id: Items_UpdateAppBackend
capability: apps/app-backends/update
method: PATCH
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 151 — Items_UpdateAppBackend

## Commonly confused with

### Fabric 147 — Items_ListAppBackends

This id updates one specific, already-identified AppBackend's name or description (PATCH); sibling 147 (list) enumerates every AppBackend in a workspace and changes nothing (GET).

Choose Fabric 147 when: the AppBackend to change hasn't been identified yet and the full set needs to be browsed.
Choose this operation when: a specific AppBackend's display name or description needs to change.

### Fabric 148 — Items_CreateAppBackend

This id updates an already-existing AppBackend's name or description (PATCH); sibling 148 (create) brings a brand-new AppBackend into existence (POST).

Choose Fabric 148 when: the AppBackend doesn't exist yet and needs to be created.
Choose this operation when: the AppBackend already exists and only its name or description needs to change.

### Fabric 149 — Items_DeleteAppBackend

This id changes an AppBackend's name or description while keeping it in place (PATCH); sibling 149 (delete) permanently removes that item (DELETE).

Choose Fabric 149 when: the AppBackend should stop existing entirely.
Choose this operation when: the AppBackend should keep existing but with a different name or description.

### Fabric 150 — Items_GetAppBackend

This id changes an AppBackend's name or description (PATCH); sibling 150 (get) retrieves that item's current properties without changing anything (GET).

Choose Fabric 150 when: only the AppBackend's current properties need to be read, with no change made.
Choose this operation when: the AppBackend's display name or description needs to actually change.
