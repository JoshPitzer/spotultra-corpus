---
plane: PowerBI
spotultra_id: "57"
operation_id: Users_GetUserArtifactAccessAsAdmin
capability: user-access/user-access/list-artifact-access
method: GET
path: /v1.0/myorg/admin/users/{userId}/artifactAccess
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 57 — Users_GetUserArtifactAccessAsAdmin

## Use this when

- As a Fabric administrator, you need to see every Power BI report, dashboard, dataset, or other item a specific user can access, tenant-wide.
- You want to check exactly which reports and dashboards a departing employee still has access to before revoking permissions.
- You need to narrow a user's access review to just one or two Power BI item types, such as only dataflows and dashboards.
- You're investigating a guest user's access to Power BI content across the organization.
- You want to page through a large set of Power BI items a heavily-privileged user can access.
- A service principal used by a compliance tool needs to enumerate the Power BI items any user in the tenant can access.
