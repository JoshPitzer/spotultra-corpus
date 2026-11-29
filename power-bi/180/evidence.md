---
plane: PowerBI
spotultra_id: "180"
operation_id: Datasets_GetQueryScaleOutSyncStatusInGroup
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-queries.json` — the operation located by `"x-spotultra-spotultra-id": "180"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-queries.json` (spec record)

Returns the query scale-out sync status for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].description`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].description`)
Limitations: caller must have Write permissions on the dataset. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].description`)
The operation's summary explicitly states it reports on the dataset "from the specified workspace," (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].summary`) and its path includes a `groupId` segment absent from the sibling "My workspace" operation — confirming this operation targets a dataset inside a specific named group/workspace. This operation also states an explicit limitation, "Caller must have Write permissions on the dataset," (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].description`) which is not stated on the sibling "My workspace" status-check operation.

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-query-scale-out-sync-status-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus`.
URI parameters: `datasetId` (path, required, string); `groupId` (path, required, string uuid) — the workspace ID.
Response `200 OK` returns `DatasetQueryScaleOutSyncStatus`: `commitVersion`, `commitTimestamp`, `targetSyncVersion`, `targetSyncTimestamp`, `triggerReason` (explicit, automatic, or system), `syncStartTime`, `syncEndTime`, `minActiveReadVersion`, `minActiveReadTimestamp`, `scaleOutStatus`.
