---
plane: PowerBI
spotultra_id: "185"
operation_id: Datasets_CancelRefreshInGroup
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 185 — Datasets_CancelRefreshInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "185"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Cancels the specified refresh operation for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/cancel-refresh-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}`.
URI parameters: `groupId` (path, required, string, uuid) — the workspace ID; `datasetId` (path, required, string, uuid) — the dataset ID; `refreshId` (path, required, string, uuid) — the refresh ID.
Response: 200 OK, no response body.

## Service behaviour

On 2026-12-27, in a development tenant, a running standard refresh was cancelled by the `requestId` of its history entry. A completed enhanced refresh, a completed standard refresh and a cancelled one were each refused with 409 `InvalidRequest`, saying that the refresh has that status and cannot be cancelled. While a refresh ran, its history entry had the status `Unknown`.
