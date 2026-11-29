---
plane: PowerBI
spotultra_id: "107"
operation_id: Datasets_GetQueryScaleOutSyncStatus
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

## Commonly confused with

### PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

This is the identical status-check capability, but its path additionally requires a `groupId`, addressing a dataset that lives in one specific named group/workspace rather than "My workspace."

Choose PowerBI 180 when: the dataset whose sync status is needed lives in a specific named group/workspace.
Choose this operation when: the dataset is reported on from "My workspace," per this operation's own scope.

### PowerBI 106 — Datasets_TriggerQueryScaleOutSync

This triggers a NEW sync rather than checking the status of one.

Choose PowerBI 106 when: the goal is to force a new sync to happen now.
Choose this operation when: the goal is only to see the current sync status, not to force a new sync.

### PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

This is the group-scoped sync trigger, not a status-check operation.

Choose PowerBI 179 when: a new sync needs to be forced for a dataset in a specific group.
Choose this operation when: the goal is to check the sync status of a "My workspace" dataset, not to trigger a new sync.

### PowerBI 104 — Datasets_ExecuteQueries

This executes a DAX query against a dataset, unrelated to scale-out sync status.

Choose PowerBI 104 when: the goal is to get data out of the dataset via a DAX query.
Choose this operation when: the goal is to check the sync status of the dataset's read-only replicas, not to query data.

### PowerBI 177 — Datasets_ExecuteQueriesInGroup

This is the group-scoped variant of executing a DAX query, not a status-check operation.

Choose PowerBI 177 when: the goal is to run a DAX query against a dataset in a specific group.
Choose this operation when: the goal is to check a "My workspace" dataset's replica sync status.
