---
plane: PowerBI
spotultra_id: "180"
operation_id: Datasets_GetQueryScaleOutSyncStatusInGroup
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

## 1. Confirming a workspace dataset's sync finished

After triggering a scale-out sync on a dataset that lives in a shared team workspace, an automation with Write permissions on the dataset checks this status to confirm `syncEndTime` shows the sync completed.

## 2. Investigating stale numbers in a team's reports

Someone notices a report built on a workspace dataset seems to lag behind recently refreshed data and checks the dataset's sync status to see how far its read-only replicas are behind the latest commit.

## 3. Verifying scale-out is active for a workspace dataset

Before troubleshooting replica lag on a dataset in a specific workspace, an administrator with Write permissions on the dataset checks its `scaleOutStatus` to confirm scale-out is enabled rather than disabled by a tenant setting or unsupported storage mode.
