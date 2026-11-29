---
plane: PowerBI
spotultra_id: "180"
operation_id: Datasets_GetQueryScaleOutSyncStatusInGroup
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the current query scale-out sync status of a dataset that lives in a specific named workspace, addressed by `groupId` together with `datasetId` in the path. It reports how far the dataset's read-only query replicas have progressed toward the latest committed data version; it does not trigger a new sync, only report the state of the most recent one.

The response tells the caller both what the latest committed data version is and what version the replicas are being (or were) synced toward, along with when that sync started and ended, the minimum version currently being actively read from, and why the most recent sync happened — explicitly triggered, automatic, or in response to a system event. This operation can be called by a service principal profile.

## What it returns or changes

This is a read-only call: it changes no tenant state and takes no request body. The response is `DatasetQueryScaleOutSyncStatus`: `commitVersion` and `commitTimestamp`, `targetSyncVersion` and `targetSyncTimestamp`, `triggerReason`, `syncStartTime` and `syncEndTime`, `minActiveReadVersion` and `minActiveReadTimestamp`, and `scaleOutStatus` (Enabled, TenantSettingDisabled, StorageModeNotSupported, or ReadOnlyReplicasDisabled).

## Who can call it and at what scope

Results are scoped to one dataset that lives in one specific named workspace (group), identified by `groupId` in the path — not the caller's own personal "My Workspace." The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All, and must have Write permissions on the dataset itself. This call can be made by a service principal profile.

## Limitations

Caller must have Write permissions on the dataset. The `scaleOutStatus` field itself communicates conditions where scale-out isn't active — for example if the tenant setting is disabled, the dataset's storage mode doesn't support it, or the maximum read-only replicas is set to 0.
