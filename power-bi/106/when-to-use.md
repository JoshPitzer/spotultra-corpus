---
plane: PowerBI
spotultra_id: "106"
operation_id: Datasets_TriggerQueryScaleOutSync
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 106 — Datasets_TriggerQueryScaleOutSync

## Use this when

- You just refreshed a dataset's data and want its read-only query replicas to catch up to the new version right away, rather than waiting for the next automatic sync.
- You want a sync recorded as explicitly triggered rather than automatic or system-initiated, for troubleshooting or auditing purposes.
- You need the dataset's replicas current before query-heavy reporting activity begins.
- You want to force a sync and immediately see the resulting commit and target sync versions in the response.
