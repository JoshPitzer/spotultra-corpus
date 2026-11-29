---
plane: PowerBI
spotultra_id: "5"
operation_id: Users_RefreshUserPermissions
capability: tenant-identity/refresh-user-permissions/refresh
method: POST
path: /v1.0/myorg/RefreshUserPermissions
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 5 — Users_RefreshUserPermissions

## Operation

POST `/v1.0/myorg/RefreshUserPermissions` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation refreshes the calling user's or service principal's permissions in Power BI. When someone is granted new permissions to a workspace, an app, or a Power BI item such as a report or dashboard, those new permissions might not be immediately visible through other API calls. Calling this operation forces Power BI to refresh the permission state so that later calls reflect the change.

The documentation is explicit that this should be called before other API calls that depend on the new access, and that the refresh itself takes about two minutes to take effect — callers should wait that long before relying on the updated permissions in subsequent calls.

This is a write action in the sense that it triggers a server-side refresh, but it does not create, modify, or delete any workspace, item, or permission grant itself; it only causes previously granted permissions to become effective sooner through the API.

## What it returns or changes

The call takes no request body and no parameters. On success it returns 200 OK with no described response body. The effect is not a returned payload but a change in when previously-granted permissions become visible to later API calls — after roughly two minutes, calls that depend on the new permissions (for example, accessing a workspace or item just shared with the caller) should reflect them.

## Who can call it and at what scope

The refresh applies to the calling identity's own permissions. Per the spec, this call can be made by a service principal profile, and it requires the `Workspace.Read.All` or `Workspace.ReadWrite.All` delegated scope.

## Limitations

Maximum one call per user per hour.
