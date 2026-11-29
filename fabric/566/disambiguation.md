---
plane: Fabric
spotultra_id: "566"
operation_id: Workspaces_RemoveAdminTemporaryAccess
capability: user-access/temporary-access/remove
method: POST
path: /v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 566 — Workspaces_RemoveAdminTemporaryAccess

## Commonly confused with

### Fabric 318 — Workspaces_GrantAdminTemporaryAccess

This grants the admin temporary access to a user's "My Workspace" rather than removing it.

Choose Fabric 318 when: the admin needs to begin a new period of temporary access into the user's personal workspace.
Choose this operation when: the admin's existing temporary access to the personal workspace should be ended.
