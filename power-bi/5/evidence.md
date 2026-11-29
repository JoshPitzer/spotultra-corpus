---
plane: PowerBI
spotultra_id: "5"
operation_id: Users_RefreshUserPermissions
capability: tenant-identity/refresh-user-permissions/refresh
method: POST
path: /v1.0/myorg/RefreshUserPermissions
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 5 — Users_RefreshUserPermissions

## Spec source

`tools/sources/authoring/tenant-identity/actions/refresh-user-permissions.json` — the operation located by `"x-spotultra-spotultra-id": "5"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-identity/actions/refresh-user-permissions.json` (spec record)

Refreshes user permissions in Power BI. (`paths["/v1.0/myorg/RefreshUserPermissions"]["post"].summary`)
When a user is granted permissions to a workspace, app, or Power BI item (such as a report or a dashboard), the new permissions might not be immediately available through API calls. This operation refreshes user permissions to ensure they're fully updated. (`paths["/v1.0/myorg/RefreshUserPermissions"]["post"].description`)
Important: Call Refresh User Permissions before making other API calls. Since it takes about two minutes for the permissions to get refreshed, wait for two minutes before making other API calls. (`paths["/v1.0/myorg/RefreshUserPermissions"]["post"].description`)
Permissions: This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded. (`paths["/v1.0/myorg/RefreshUserPermissions"]["post"].description`)
Required Scope: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1.0/myorg/RefreshUserPermissions"]["post"].description`)
Limitations: Maximum one call per user per hour. (`paths["/v1.0/myorg/RefreshUserPermissions"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/users/refresh-user-permissions

URI: `POST https://api.powerbi.com/v1.0/myorg/RefreshUserPermissions`.
No request body. Response 200 OK with no body content described.
