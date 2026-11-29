---
plane: PowerBI
spotultra_id: "179"
operation_id: Datasets_TriggerQueryScaleOutSyncInGroup
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

## Use this when

- You just refreshed a dataset that lives in a specific workspace and want its read-only query replicas to catch up to the new version right away.
- You want a sync recorded as explicitly triggered rather than automatic or system-initiated, for troubleshooting or auditing a workspace dataset.
- You need a workspace dataset's replicas current before query-heavy reporting activity begins.
- You're automating this with a service principal and need to force a sync of a dataset that lives in a specific named workspace.
