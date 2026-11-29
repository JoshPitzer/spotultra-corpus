---
plane: Fabric
spotultra_id: "148"
operation_id: Items_CreateAppBackend
capability: apps/app-backends/create
method: POST
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 148 — Items_CreateAppBackend

## Commonly confused with

### Fabric 147 — Items_ListAppBackends

This id creates a new AppBackend (POST); sibling 147 (list) enumerates the AppBackends that already exist in a workspace (GET) and changes nothing.

Choose Fabric 147 when: the existing AppBackends in a workspace need to be seen or an ID needs to be found.
Choose this operation when: a brand-new AppBackend needs to be added to the workspace.

### Fabric 149 — Items_DeleteAppBackend

This id creates a new AppBackend (POST); sibling 149 (delete) permanently removes one specific, already-identified AppBackend (DELETE).

Choose Fabric 149 when: an AppBackend that already exists needs to be removed.
Choose this operation when: a new AppBackend needs to come into existence.

### Fabric 150 — Items_GetAppBackend

This id creates a new AppBackend (POST); sibling 150 (get) retrieves the properties of one specific, already-existing AppBackend (GET) and changes nothing.

Choose Fabric 150 when: the details of an AppBackend that already exists need to be looked up.
Choose this operation when: the AppBackend doesn't exist yet and needs to be created.

### Fabric 151 — Items_UpdateAppBackend

This id creates a new AppBackend (POST); sibling 151 (update) changes the display name or description of one specific, already-existing AppBackend (PATCH).

Choose Fabric 151 when: an AppBackend that already exists needs its name or description changed.
Choose this operation when: the AppBackend doesn't exist yet and needs to be created for the first time.
