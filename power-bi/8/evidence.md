---
plane: PowerBI
spotultra_id: "8"
operation_id: Apps_GetAppUsersAsAdmin
capability: user-access/artifact-users/app
method: GET
path: /v1.0/myorg/admin/apps/{appId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 8 — Apps_GetAppUsersAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/artifact-users.json` — the operation located by `"x-spotultra-spotultra-id": "8"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/artifact-users.json` (spec record)

Returns a list of users that have access to the specified app. (`paths["/v1.0/myorg/admin/apps/{appId}/users"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/apps/{appId}/users"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/apps/{appId}/users"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/apps/{appId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/apps-get-app-users-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/apps/{appId}/users`.
URI parameter: `appId` (path, required, string, uuid) — the app ID.
Response `AppUsers` (OData wrapper) contains `@odata.context` and `value` (array of `AppUser`).
`AppUser` fields: `appUserAccessRight`, `displayName`, `emailAddress`, `graphId` (identifier of the principal in Microsoft Graph, only available for admin APIs), `identifier`, `principalType`.
`AppUserAccessRight` enum: None, Read, ReadWrite, ReadReshare, ReadWriteReshare, ReadExplore, ReadCopy, ReadExploreCopy, ReadReshareExplore, ReadReshareExploreCopy, ReadWriteExplore, ReadWriteReshareExplore, ReadWriteExploreCopy, ReadReshareCopy, All.
`PrincipalType` enum: None (no principal type, used for whole organization level access), User, Group, App.
Sample response shows a `value` array of `AppUser` entries, each carrying the always-present `appUserAccessRight` (an `AppUserAccessRight` value) and an optional `principalType` (a `PrincipalType` value).
