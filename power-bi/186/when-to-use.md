---
plane: PowerBI
spotultra_id: "186"
operation_id: Datasets_GetRefreshExecutionDetailsInGroup
capability: semantic-models/dataset-refresh/get-refresh-execution-details
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 186 — Datasets_GetRefreshExecutionDetailsInGroup

## Use this when

- You have a specific `refreshId` for a dataset in a team/group workspace and want to know exactly what happened during that refresh.
- You need to see which specific tables or partitions failed within a workspace dataset's refresh, not just that the refresh as a whole failed.
- You want to read the engine error or warning messages produced by a particular refresh run on a workspace dataset.
- You need to confirm whether a specific workspace refresh is still `InProgress`, or has finished as `Completed`, `Failed`, `TimedOut`, or `Cancelled`.
- You're automating incident diagnostics for workspace datasets using a service principal profile and need one refresh's full detail.
- You're deciding whether a running workspace refresh should be cancelled and want its current detailed status first.
