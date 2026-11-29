---
plane: PowerBI
spotultra_id: "27"
operation_id: Datasets_GetDatasetUsersAsAdmin
capability: user-access/artifact-users/dataset
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 27 — Datasets_GetDatasetUsersAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/artifact-users.json` — the operation located by `"x-spotultra-spotultra-id": "27"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/artifact-users.json` (spec record)

Returns a list of users that have access to the specified dataset. (`paths["/v1.0/myorg/admin/datasets/{datasetId}/users"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. The permissions for this API call are listed in Datasets permissions. (`paths["/v1.0/myorg/admin/datasets/{datasetId}/users"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/datasets/{datasetId}/users"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/datasets/{datasetId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/datasets-get-dataset-users-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/datasets/{datasetId}/users`.
URI parameter: `datasetId` (path, required, string, uuid) — the dataset ID.
Response `DatasetUsers` (OData wrapper) contains `@odata.context` and `value` (array of `DatasetUser`).
`DatasetUser` fields: `datasetUserAccessRight`, `displayName`, `emailAddress`, `graphId` (identifier of the principal in Microsoft Graph, only available for admin APIs), `identifier`, `principalType`, `profile`, `userType`.
`DatasetUserAccessRight` enum: None, Read, ReadWrite, ReadReshare, ReadWriteReshare, ReadExplore, ReadReshareExplore, ReadWriteExplore, ReadWriteReshareExplore.
`PrincipalType` enum: None (no principal type, used for whole organization level access), User, Group, App.
The sample response shows `value` user entries carrying `datasetUserAccessRight` and `principalType`, both string enums that the contract marks as always present.

Note: this admin-scoped operation (path `/admin/datasets/{datasetId}/users`) is distinct from the non-admin `Datasets_GetDatasetUsers` operation (path `/datasets/{datasetId}/users`, capability `user-access/dataset-users/get-users`), which is scoped to the caller's own My-Workspace dataset rather than to any dataset in the tenant.
