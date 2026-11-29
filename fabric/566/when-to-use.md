---
plane: Fabric
spotultra_id: "566"
operation_id: Workspaces_RemoveAdminTemporaryAccess
capability: user-access/temporary-access/remove
method: POST
path: /v1/admin/workspaces/{workspaceId}/removeAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 566 — Workspaces_RemoveAdminTemporaryAccess

## Use this when

- As a tenant administrator, you've finished investigating a user's personal "My Workspace" and want to end your temporary access before its 24-hour window expires.
- A compliance review of a specific user's personal workspace is complete and the admin's temporary access should be revoked promptly.
- You granted temporary access to a personal workspace by mistake and need to remove it immediately.
- An automated governance process, running as a service principal with tenant admin rights, needs to explicitly release temporary access it previously obtained into a user's personal workspace once its scan is done.
- You want to confirm and enforce that no lingering temporary admin access remains on a user's "My Workspace" after a support case is closed.
