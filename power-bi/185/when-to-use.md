---
plane: PowerBI
spotultra_id: "185"
operation_id: Datasets_CancelRefreshInGroup
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 185 — Datasets_CancelRefreshInGroup

## Use this when

- A refresh you triggered on a dataset in a specific team/group workspace is taking far longer than expected and you want to stop it.
- You started a refresh on a workspace dataset with the wrong parameters and need to stop it before it finishes so you can restart it correctly.
- A refresh on a workspace dataset is holding a lock or consuming resources you need released right away.
- You've confirmed via a refresh's execution details that a workspace refresh is stuck `InProgress` and want to end it rather than keep waiting.
- You're automating incident response for workspace datasets using a service principal profile and need to cancel a refresh programmatically.
- You need to stop a specific in-progress refresh on a workspace dataset, identified by its `refreshId`, without affecting the dataset's recurring schedule.
