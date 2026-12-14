---
plane: PowerBI
spotultra_id: "193"
operation_id: Datasets_PutDatasetUserInGroup
capability: user-access/dataset-users/put-user
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 193 — Datasets_PutDatasetUserInGroup

## Spec source

`tools/sources/authoring/user-access/actions/dataset-users.json` — the operation located by `"x-spotultra-spotultra-id": "193"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/dataset-users.json` (spec record)

Updates the existing dataset permissions of the specified user to the specified permissions. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["put"].summary`)
When user permissions to a dataset have been recently updated, the new permissions might not be immediately available through API calls. To refresh user permissions, use the Refresh User Permissions API call. This API call can be used to remove all the dataset permissions of the specified user by using `datasetUserAccessRight: None`. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["put"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["put"].description`)
Permissions: the permissions for this API call are listed in Datasets permissions. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["put"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/put-dataset-user-in-group

Limitations: updating permissions to service principals (app principalType) isn't supported; caller must have ReadWriteReshare permissions on the dataset (folder admins, members and contributors with Reshare permissions, or dataset owners); this API can't be used to add or remove write permission; this API can't be used to remove folder-level inherited permissions (folder admins/members inherit ReadWriteReshareExplore, contributors inherit ReadWriteExplore, viewers inherit Read on the folder's datasets).
Interface: `PUT https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users`.
URI parameters: `groupId` (path, required, string uuid) — the workspace ID; `datasetId` (path, required, string) — the dataset ID.
Request body (`DatasetUserAccess`): `identifier` (required), `principalType` (required), `datasetUserAccessRight` (required, one of None, Read, ReadWrite, ReadReshare, ReadWriteReshare, ReadExplore, ReadReshareExplore, ReadWriteExplore, ReadWriteReshareExplore).
Sample requests are `PUT .../groups/{groupId}/datasets/{datasetId}/users` bodies carrying the three required string members `identifier`, `principalType` and `datasetUserAccessRight`, one principal per request.
200 OK response with no body.

## Service behaviour

An independent live test on a disposable synthetic model returned HTTP 400 `InvalidRequest` for `principalType: App`, stating that only User or Group principal types are supported. A verified empty-group control succeeded and its resulting grant was read back. Temporary grants were removed and their absence verified. The authored source description also excludes app principals. Ruling `SR-PBI-193-APP-PRINCIPAL` records only the observed App refusal and leaves the shared enum intact.
