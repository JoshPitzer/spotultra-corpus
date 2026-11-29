---
plane: PowerBI
spotultra_id: "106"
operation_id: Datasets_TriggerQueryScaleOutSync
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 106 — Datasets_TriggerQueryScaleOutSync

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation triggers a synchronization of a dataset's read-only query replicas — the copies of a dataset used to serve read queries at scale (query scale-out) — bringing them up to date with the latest committed version of the data, for a dataset the documentation describes as being acted on "from My workspace." It does not run any query against the data itself; it only forces the replica-sync mechanism to run now rather than waiting for its normal automatic or system-triggered timing.

Calling this operation records the resulting sync as explicitly triggered, distinguishing it from syncs that happen automatically or as a side effect of a system event.

## What it returns or changes

This is a write operation: it initiates a sync of the dataset's read-only replicas. The response returns `DatasetQueryScaleOutSyncStatus`: `commitVersion` and `commitTimestamp` (the latest committed data version), `targetSyncVersion` and `targetSyncTimestamp` (the version replicas are being synced toward), `triggerReason` (explicit for this call), `syncStartTime` and `syncEndTime`, `minActiveReadVersion` and `minActiveReadTimestamp`, and `scaleOutStatus` (Enabled, TenantSettingDisabled, StorageModeNotSupported, or ReadOnlyReplicasDisabled).

## Who can call it and at what scope

The sync is scoped to one dataset, identified by `datasetId`, described as acted on "from My workspace" — this call's path carries no group/workspace segment. The caller needs the delegated scope Dataset.ReadWrite.All.

## Limitations

None stated beyond the required scope. The response's `scaleOutStatus` field itself communicates conditions where scale-out cannot proceed — for example if the tenant setting is disabled, the dataset's storage mode doesn't support it, or the maximum read-only replicas is set to 0.
