---
plane: Fabric
spotultra_id: "318"
operation_id: Workspaces_GrantAdminTemporaryAccess
capability: user-access/temporary-access/grant
method: POST
path: /v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 318 — Workspaces_GrantAdminTemporaryAccess

## Commonly confused with

### Fabric 566 — Workspaces_RemoveAdminTemporaryAccess

This revokes the admin's temporary access to a user's "My Workspace" rather than granting it.

Choose Fabric 566 when: the admin's temporary access to the personal workspace is no longer needed and should be revoked before or after its 24-hour window expires.
Choose this operation when: the admin needs to begin a new period of temporary access into the user's personal workspace.
