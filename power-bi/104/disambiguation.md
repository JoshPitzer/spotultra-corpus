---
plane: PowerBI
spotultra_id: "104"
operation_id: Datasets_ExecuteQueries
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 104 — Datasets_ExecuteQueries

## Commonly confused with

### PowerBI 177 — Datasets_ExecuteQueriesInGroup

This executes the identical DAX query capability, but its path additionally requires a `groupId`, addressing a dataset that lives in one specific named group/workspace rather than being reached by dataset id alone.

Choose PowerBI 177 when: the request needs to name a specific group/workspace the dataset lives in.
Choose this operation when: the dataset can be addressed by its id alone, per this operation's "My workspace or another workspace" scope.

### PowerBI 106 — Datasets_TriggerQueryScaleOutSync

This synchronizes read-only query replicas for a dataset rather than executing a DAX query against it.

Choose PowerBI 106 when: the goal is to force the dataset's read-only replicas to catch up to the latest data, not to query the data itself.
Choose this operation when: the goal is to run a DAX query and get back result rows.

### PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

This checks the sync status of a dataset's read-only query replicas rather than executing a DAX query.

Choose PowerBI 107 when: the goal is to see whether the dataset's replicas are caught up, not to query the data.
Choose this operation when: the goal is to run a DAX query and get back result rows.

### PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

This is the group-scoped variant of triggering scale-out sync, not a query-execution operation.

Choose PowerBI 179 when: a dataset's read-only replicas in a specific group need to be synced.
Choose this operation when: the goal is to run a DAX query and get back result rows.

### PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

This is the group-scoped variant of checking scale-out sync status, not a query-execution operation.

Choose PowerBI 180 when: the sync status of a dataset's replicas in a specific group needs to be checked.
Choose this operation when: the goal is to run a DAX query and get back result rows.
