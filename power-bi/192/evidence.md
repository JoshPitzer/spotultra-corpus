---
plane: PowerBI
spotultra_id: "192"
operation_id: Datasets_PostDatasetUserInGroup
capability: user-access/dataset-users/post-user
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 192 — Datasets_PostDatasetUserInGroup

## Spec source

`tools/sources/authoring/user-access/actions/dataset-users.json` — the operation located by `"x-spotultra-spotultra-id": "192"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/dataset-users.json` (spec record)

Grants the specified user's permissions to the specified dataset. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["post"].summary`)
When user permissions to a dataset have been recently updated, the new permissions might not be immediately available through API calls. To refresh user permissions, use the Refresh User Permissions API call. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["post"].description`)
Limitations: adding permissions to service principals (app principalType) isn't supported; caller must have ReadReshare permissions on the dataset; this API call can't be used to grant dataset Write permission on the dataset. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/post-dataset-user-in-group

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users`.
URI parameters: `groupId` (path, required, string uuid) — the workspace ID; `datasetId` (path, required, string) — the dataset ID.
Request body (`PostDatasetUserAccess`): `identifier` (required), `principalType` (required: None, User, Group, App), `datasetUserAccessRight` (required, one of Read, ReadReshare, ReadExplore, ReadReshareExplore).
Sample requests are `POST .../groups/{groupId}/datasets/{datasetId}/users` bodies carrying the three required string members `identifier`, `principalType` and `datasetUserAccessRight`, one principal per request.
200 OK response with no body.

## Service behaviour

An independent live test on a disposable synthetic model returned HTTP 400 `InvalidRequest` for `principalType: App`, stating that only User or Group principal types are supported. A verified empty-group control succeeded and its resulting grant was read back. Temporary grants were removed and their absence verified. The authored source description also excludes app principals. Ruling `SR-PBI-192-APP-PRINCIPAL` records only the observed App refusal and leaves the shared enum intact.
