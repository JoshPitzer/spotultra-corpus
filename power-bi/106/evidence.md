---
plane: PowerBI
spotultra_id: "106"
operation_id: Datasets_TriggerQueryScaleOutSync
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 106 — Datasets_TriggerQueryScaleOutSync

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-queries.json` — the operation located by `"x-spotultra-spotultra-id": "106"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-queries.json` (spec record)

Triggers a query scale-out sync of read-only replicas for the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync"]["post"].description`)
The operation's summary explicitly states it acts on the dataset "from **My workspace**," (`paths["/v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync"]["post"].summary`) and the path carries no `groupId` segment — distinct from the group-scoped sibling operation whose path includes `groupId`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/trigger-query-scale-out-sync

Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync`.
URI parameter: `datasetId` (path, required, string).
Response `200 OK` returns `DatasetQueryScaleOutSyncStatus`: `commitVersion`, `commitTimestamp`, `targetSyncVersion`, `targetSyncTimestamp`, `triggerReason` (explicit, automatic, or system), `syncStartTime`, `syncEndTime`, `minActiveReadVersion`, `minActiveReadTimestamp`, `scaleOutStatus` (Enabled, TenantSettingDisabled, StorageModeNotSupported, or ReadOnlyReplicasDisabled).
The 200 response's optional string `triggerReason` (allowed values `automatic`, `explicit`, `system`) records why a sync ran; in the documented sample it is `explicit`, which indicates that a call to this operation is recorded as an explicit trigger.
