---
plane: PowerBI
spotultra_id: "5"
operation_id: Users_RefreshUserPermissions
capability: tenant-identity/refresh-user-permissions/refresh
method: POST
path: /v1.0/myorg/RefreshUserPermissions
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 5 — Users_RefreshUserPermissions

## Use this when

- A user or service principal was just granted access to a workspace, app, report, or dashboard, and subsequent API calls need to reflect that access right away rather than waiting for it to propagate on its own.
- An automation script is about to call other Power BI APIs against a resource whose permissions changed moments earlier, and needs those permissions to be current before proceeding.
- A service principal profile's access was just updated and the caller wants to force that change to take effect before continuing.
- A workflow is failing intermittently with permission errors right after a sharing or role-assignment step, and the fix is to force a permissions refresh and wait before retrying.
- A caller wants to proactively refresh their own permission state at the start of a batch of API calls to avoid stale-permission failures partway through.
