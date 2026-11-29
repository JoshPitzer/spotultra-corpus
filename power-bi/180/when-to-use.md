---
plane: PowerBI
spotultra_id: "180"
operation_id: Datasets_GetQueryScaleOutSyncStatusInGroup
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

## Use this when

- You want to know whether a dataset in a specific workspace has read-only replicas caught up to the latest committed data.
- You're troubleshooting reports built on a team dataset that seem to show stale data and want to check its replica sync history.
- You need to confirm a sync triggered against a workspace dataset actually completed before relying on the replicas being current.
- You want to check whether query scale-out is active for a dataset in a specific workspace, or disabled by a tenant setting, storage mode, or replica configuration.
- You're automating this check with a service principal that has Write permissions on the dataset.
