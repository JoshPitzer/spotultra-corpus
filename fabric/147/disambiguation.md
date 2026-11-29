---
plane: Fabric
spotultra_id: "147"
operation_id: Items_ListAppBackends
capability: apps/app-backends/list
method: GET
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 147 — Items_ListAppBackends

## Commonly confused with

### Fabric 148 — Items_CreateAppBackend

This id lists all items of this type (GET) and changes nothing; sibling 148 (create) adds a brand-new AppBackend to the workspace (POST).

Choose Fabric 148 when: a new AppBackend needs to be added to the workspace.
Choose this operation when: the existing AppBackends in the workspace need to be enumerated.

### Fabric 149 — Items_DeleteAppBackend

This id lists all items of this type (GET) and changes nothing; sibling 149 (delete) permanently removes one specific AppBackend by id (DELETE).

Choose Fabric 149 when: a specific AppBackend, already identified, needs to be removed.
Choose this operation when: the full set of AppBackends in the workspace needs to be seen.

### Fabric 150 — Items_GetAppBackend

This id lists all items of this type (GET); sibling 150 (get) retrieves only one specific AppBackend by its id (GET).

Choose Fabric 150 when: the AppBackend's ID is already known and only that one item's details are needed.
Choose this operation when: the complete set of AppBackends in the workspace, not just one, is needed.

### Fabric 151 — Items_UpdateAppBackend

This id lists all items of this type (GET) and changes nothing; sibling 151 (update) modifies one specific AppBackend's properties by id (PATCH).

Choose Fabric 151 when: a specific, already-identified AppBackend's name or description needs to change.
Choose this operation when: the goal is simply to see what AppBackends exist, not to change any of them.
