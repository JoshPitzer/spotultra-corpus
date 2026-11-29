---
plane: PowerBI
spotultra_id: "106"
operation_id: Datasets_TriggerQueryScaleOutSync
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 106 — Datasets_TriggerQueryScaleOutSync

## Commonly confused with

### PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

This is the identical sync-triggering capability, but its path additionally requires a `groupId`, addressing a dataset that lives in one specific named group/workspace rather than "My workspace."

Choose PowerBI 179 when: the dataset whose replicas need syncing lives in a specific named group/workspace.
Choose this operation when: the dataset is acted on from "My workspace," per this operation's own scope.

### PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

This checks the STATUS of a sync rather than triggering a new one.

Choose PowerBI 107 when: the goal is only to see the current sync status, not to force a new sync.
Choose this operation when: the goal is to force a new sync to happen now.

### PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

This is the group-scoped status check, not a sync-triggering operation.

Choose PowerBI 180 when: the sync status of a dataset in a specific group needs to be checked, not forced.
Choose this operation when: the goal is to force a new sync of a "My workspace" dataset's replicas.

### PowerBI 104 — Datasets_ExecuteQueries

This executes a DAX query against a dataset, unrelated to scale-out replica sync.

Choose PowerBI 104 when: the goal is to get data out of the dataset via a DAX query.
Choose this operation when: the goal is to force the dataset's read-only replicas to catch up, not to query data.

### PowerBI 177 — Datasets_ExecuteQueriesInGroup

This is the group-scoped variant of executing a DAX query, not a sync-triggering operation.

Choose PowerBI 177 when: the goal is to run a DAX query against a dataset in a specific group.
Choose this operation when: the goal is to force a "My workspace" dataset's replicas to sync.
