---
plane: PowerBI
spotultra_id: "107"
operation_id: Datasets_GetQueryScaleOutSyncStatus
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-queries.json` — the operation located by `"x-spotultra-spotultra-id": "107"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-queries.json` (spec record)

Returns the query scale-out sync status for the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].description`)
The operation's summary explicitly states it reports on the dataset "from **My workspace**," (`paths["/v1.0/myorg/datasets/{datasetId}/queryScaleOut/syncStatus"]["get"].summary`) and the path carries no `groupId` segment — distinct from the group-scoped sibling operation whose path includes `groupId`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-query-scale-out-sync-status

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/queryScaleOut/syncStatus`.
URI parameter: `datasetId` (path, required, string).
Response `200 OK` returns `DatasetQueryScaleOutSyncStatus`: `commitVersion`, `commitTimestamp`, `targetSyncVersion`, `targetSyncTimestamp`, `triggerReason` (explicit, automatic, or system), `syncStartTime`, `syncEndTime`, `minActiveReadVersion`, `minActiveReadTimestamp`, `scaleOutStatus` (Enabled, TenantSettingDisabled, StorageModeNotSupported, or ReadOnlyReplicasDisabled).
The 200 response's optional string `triggerReason` (allowed values `automatic`, `explicit`, `system`) indicates the returned status can reflect the reason the most recent sync happened.
