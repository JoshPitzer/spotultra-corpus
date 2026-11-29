---
plane: PowerBI
spotultra_id: "113"
operation_id: Datasets_GetRefreshExecutionDetails
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 113 — Datasets_GetRefreshExecutionDetails

## Use this when

- You have a specific `refreshId` for a My-Workspace dataset and want to know exactly what happened during that refresh.
- You need to see which specific tables or partitions failed within a refresh, not just that the refresh as a whole failed.
- You want to read the engine error or warning messages produced by a particular refresh run.
- You need to confirm whether a specific refresh is still `InProgress`, or has finished as `Completed`, `Failed`, `TimedOut`, or `Cancelled`.
- You want to know exactly how a specific refresh was initiated — scheduled, on-demand, via API, via XMLA, or via enhanced refresh.
- You're deciding whether a running refresh should be cancelled and want its current detailed status first.
