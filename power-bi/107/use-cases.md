---
plane: PowerBI
spotultra_id: "107"
operation_id: Datasets_GetQueryScaleOutSyncStatus
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

## 1. Confirming a triggered sync completed

After forcing a scale-out sync on a dataset, an automation polls this operation to check `syncEndTime` and confirm the sync finished before assuming replicas are current.

## 2. Investigating reports that show outdated numbers

Someone notices a report seems to lag behind the latest refreshed data and checks the dataset's sync status to see how far the read-only replicas are behind the latest commit.

## 3. Verifying whether scale-out is even active for a dataset

Before troubleshooting replica lag, an administrator checks the dataset's `scaleOutStatus` to confirm scale-out is enabled rather than disabled by a tenant setting or unsupported storage mode.
