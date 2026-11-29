---
plane: PowerBI
spotultra_id: "191"
operation_id: Datasets_GetDatasetUsersInGroup
capability: user-access/dataset-users/get-users
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 191 — Datasets_GetDatasetUsersInGroup

## Spec source

`tools/sources/authoring/user-access/actions/dataset-users.json` — the operation located by `"x-spotultra-spotultra-id": "191"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/dataset-users.json` (spec record)

Returns a list of principals that have access to the specified dataset. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["get"].summary`)
When user permissions to a dataset have been recently updated, the new permissions might not be immediately available through API calls. To refresh user permissions, use the Refresh User Permissions API call. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["get"].description`)
Permissions: the permissions for this API call are listed in Datasets permissions. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["get"].description`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["get"].description`)
Limitations: caller must have ReadWriteReshare permissions on the dataset. That is, folder admins, members and contributors with Reshare permissions, or dataset owners. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-dataset-users-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users`.
URI parameters: `groupId` (path, required, string uuid) — the workspace ID; `datasetId` (path, required, string) — the dataset ID.
Response `DatasetUsersAccess` (the OData response wrapper) contains `@odata.context` and `value` (array of `DatasetUserAccess`).
`DatasetUserAccess` fields: `identifier`, `principalType` (None, User, Group, App), `datasetUserAccessRight` (None, Read, ReadWrite, ReadReshare, ReadWriteReshare, ReadExplore, ReadReshareExplore, ReadWriteExplore, ReadWriteReshareExplore).
Sample response is a `value` array of `DatasetUserAccess` entries of mixed principal types, each with its own `identifier` (string), `principalType` and `datasetUserAccessRight`, all three always present.
