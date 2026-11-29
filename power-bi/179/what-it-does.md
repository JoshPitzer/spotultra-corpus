---
plane: PowerBI
spotultra_id: "179"
operation_id: Datasets_TriggerQueryScaleOutSyncInGroup
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation triggers a synchronization of a dataset's read-only query replicas — bringing them up to date with the latest committed version of the data — for a dataset that lives in a specific named workspace, addressed by `groupId` together with `datasetId` in the path. It does not run any query against the data itself; it only forces the replica-sync mechanism to run now rather than waiting for its normal automatic or system-triggered timing.

Calling this operation records the resulting sync as explicitly triggered, distinguishing it from syncs that happen automatically or as a side effect of a system event. This operation can be called by a service principal profile.

## What it returns or changes

This is a write operation: it initiates a sync of the dataset's read-only replicas. The response returns `DatasetQueryScaleOutSyncStatus`: `commitVersion` and `commitTimestamp`, `targetSyncVersion` and `targetSyncTimestamp`, `triggerReason`, `syncStartTime` and `syncEndTime`, `minActiveReadVersion` and `minActiveReadTimestamp`, and `scaleOutStatus` (Enabled, TenantSettingDisabled, StorageModeNotSupported, or ReadOnlyReplicasDisabled).

## Who can call it and at what scope

The sync is scoped to one dataset that lives in one specific named workspace (group), identified by `groupId` in the path — not the caller's own personal "My Workspace." The caller needs the delegated scope Dataset.ReadWrite.All, and this call can be made by a service principal profile.

## Limitations

None stated beyond the required scope. The response's `scaleOutStatus` field itself communicates conditions where scale-out cannot proceed — for example if the tenant setting is disabled, the dataset's storage mode doesn't support it, or the maximum read-only replicas is set to 0.
