---
plane: PowerBI
spotultra_id: "179"
operation_id: Datasets_TriggerQueryScaleOutSyncInGroup
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-queries.json` — the operation located by `"x-spotultra-spotultra-id": "179"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-queries.json` (spec record)

Triggers a query scale-out sync of read-only replicas for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync"]["post"].summary`)
Permissions: this API call can be called by a service principal profile. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync"]["post"].description`)
The operation's summary explicitly states it acts "from the specified workspace," (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync"]["post"].summary`) and its path includes a `groupId` segment absent from the sibling "My workspace" operation — confirming this operation targets a dataset inside a specific named group/workspace rather than the caller's own "My Workspace."

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/trigger-query-scale-out-sync-in-group

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync`.
URI parameters: `datasetId` (path, required, string); `groupId` (path, required, string uuid) — the workspace ID.
Response `200 OK` returns `DatasetQueryScaleOutSyncStatus`: `commitVersion`, `commitTimestamp`, `targetSyncVersion`, `targetSyncTimestamp`, `triggerReason` (explicit, automatic, or system), `syncStartTime`, `syncEndTime`, `minActiveReadVersion`, `minActiveReadTimestamp`, `scaleOutStatus`.
