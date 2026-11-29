---
plane: Fabric
spotultra_id: "149"
operation_id: Items_DeleteAppBackend
capability: apps/app-backends/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 149 — Items_DeleteAppBackend

## Commonly confused with

### Fabric 147 — Items_ListAppBackends

This id deletes one specific, already-identified AppBackend (DELETE); sibling 147 (list) enumerates all AppBackends in a workspace (GET) and changes nothing.

Choose Fabric 147 when: the AppBackend to act on hasn't been identified yet and the full set needs to be browsed.
Choose this operation when: a specific, already-identified AppBackend needs to be permanently removed.

### Fabric 148 — Items_CreateAppBackend

This id deletes one specific, already-identified AppBackend (DELETE); sibling 148 (create) adds a brand-new AppBackend to a workspace (POST).

Choose Fabric 148 when: a new AppBackend needs to be added.
Choose this operation when: an existing AppBackend needs to be removed.

### Fabric 150 — Items_GetAppBackend

This id deletes one specific, already-identified AppBackend (DELETE) and removes it; sibling 150 (get) retrieves that item's properties without changing anything (GET).

Choose Fabric 150 when: an AppBackend's details need to be looked up without affecting it.
Choose this operation when: the AppBackend needs to be permanently removed.

### Fabric 151 — Items_UpdateAppBackend

This id deletes one specific, already-identified AppBackend (DELETE); sibling 151 (update) changes that item's display name or description while keeping it in place (PATCH).

Choose Fabric 151 when: the AppBackend should keep existing but with a different name or description.
Choose this operation when: the AppBackend should stop existing entirely.
