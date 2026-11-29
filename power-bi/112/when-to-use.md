---
plane: PowerBI
spotultra_id: "112"
operation_id: Datasets_CancelRefresh
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 112 — Datasets_CancelRefresh

## Use this when

- A refresh you triggered on a My-Workspace dataset is taking far longer than expected and you want to stop it.
- You started a refresh with the wrong parameters and need to stop it before it finishes so you can restart it correctly.
- A refresh is holding a lock or consuming resources you need released right away, and it hasn't finished naturally.
- You've confirmed via a refresh's execution details that it's stuck `InProgress` and want to end it rather than keep waiting.
- You need to stop a specific in-progress refresh on a My-Workspace dataset, identified by its `refreshId`, without affecting the dataset's recurring schedule.
