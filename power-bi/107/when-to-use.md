---
plane: PowerBI
spotultra_id: "107"
operation_id: Datasets_GetQueryScaleOutSyncStatus
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

## Use this when

- You want to know whether a dataset's read-only query replicas are caught up to the latest committed data.
- You're troubleshooting reports that seem to show stale data and want to check when the dataset's replicas last synced and why.
- You need to confirm a sync you triggered has actually completed before relying on the replicas being current.
- You want to see whether query scale-out is even active for a dataset, or disabled by a tenant setting, storage mode, or replica configuration.
- You need the exact commit and target sync versions to understand how far behind the replicas currently are.
