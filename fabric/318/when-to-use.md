---
plane: Fabric
spotultra_id: "318"
operation_id: Workspaces_GrantAdminTemporaryAccess
capability: user-access/temporary-access/grant
method: POST
path: /v1/admin/workspaces/{workspaceId}/grantAdminTemporaryAccess
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 318 — Workspaces_GrantAdminTemporaryAccess

## Use this when

- As a tenant administrator, you need to inspect the contents of a specific user's personal "My Workspace" as part of an investigation or support case.
- You need time-limited (24-hour) administrative access into a user's personal workspace rather than a permanent role assignment.
- A compliance or security review requires a tenant admin to temporarily look into what a particular user has stored in their own workspace.
- You're troubleshooting an issue reported in a user's My Workspace and need administrative visibility into it for a bounded window of time.
- A service principal with tenant admin rights needs to programmatically obtain temporary access to a designated user's personal workspace for an automated audit.
