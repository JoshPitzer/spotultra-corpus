---
plane: PowerBI
spotultra_id: "57"
operation_id: Users_GetUserArtifactAccessAsAdmin
capability: user-access/user-access/list-artifact-access
method: GET
path: /v1.0/myorg/admin/users/{userId}/artifactAccess
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 57 — Users_GetUserArtifactAccessAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/user-access.json` — the operation located by `"x-spotultra-spotultra-id": "57"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/user-access.json` (spec record)

Returns a list of Power BI items (such as reports or dashboards) that the specified user has access to. (`paths["/v1.0/myorg/admin/users/{userId}/artifactAccess"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. (`paths["/v1.0/myorg/admin/users/{userId}/artifactAccess"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/users/{userId}/artifactAccess"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/users/{userId}/artifactAccess"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/users-get-user-artifact-access-as-admin

Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/users/{userId}/artifactAccess`, with optional query parameters `continuationToken` and `artifactTypes` (comma separated list of artifact types).
Response `ArtifactAccessResponse` object contains `@odata.context`, `artifactAccessEntities` (array of `ArtifactAccessEntry`), `continuationUri`, and `continuationToken`.
`ArtifactAccessEntry` fields: `artifactId`, `displayName`, `artifactType` (Report, PaginatedReport, Dashboard, Dataset, Dataflow, PersonalGroup, Group, Workspace, Capacity, App), `accessRight`, `shareType` (only available for widely shared artifacts APIs), `sharer` (only available for widely shared artifacts APIs).
Sample requests demonstrate filtering with the optional `artifactTypes` query parameter (a comma-separated string of artifact types), and supplying the required `userId` path parameter as a graph ID, a UPN, or a guest user's UPN.

## Service behaviour

Microsoft documents the list of items as `artifactAccessEntities`. The service writes it `ArtifactAccessEntities`, with a capital A, beside `@odata.context`; each entry carries `artifactId`, `displayName`, `artifactType` and `accessRight` as documented (observed in live calls for five of five users, recorded on 2026-12-06). The contract keeps the documented name and lists `ArtifactAccessEntities` in its `aliases`.
