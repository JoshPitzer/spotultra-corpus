---
plane: PowerBI
spotultra_id: "180"
operation_id: Datasets_GetQueryScaleOutSyncStatusInGroup
capability: semantic-models/dataset-queries/get-query-scale-out-sync-status
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/syncStatus
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

## Commonly confused with

### PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

This checks the identical status capability, but against "My Workspace" rather than a specific named group, its path carries no `groupId` segment, and it does not state the "caller must have Write permissions on the dataset" limitation that this operation states.

Choose PowerBI 107 when: the dataset is reported on from "My workspace," per that operation's own scope.
Choose this operation when: the dataset lives in a specific named group/workspace.

### PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

This triggers a new sync rather than checking status, for a dataset in a specific group.

Choose PowerBI 179 when: the goal is to force a new sync for a dataset in a specific workspace.
Choose this operation when: the goal is only to check the current sync status of a workspace dataset, not to force a new sync.

### PowerBI 106 — Datasets_TriggerQueryScaleOutSync

This is the "My Workspace" sync trigger, not a status-check operation for a specific group.

Choose PowerBI 106 when: a new sync needs to be forced for a "My workspace" dataset.
Choose this operation when: the goal is to check the sync status of a dataset that lives in a specific named workspace.

### PowerBI 104 — Datasets_ExecuteQueries

This is "My Workspace" query execution, unrelated to scale-out sync status.

Choose PowerBI 104 when: the goal is to run a DAX query against a "My workspace" dataset.
Choose this operation when: the goal is to check a workspace dataset's replica sync status, not to query data.

### PowerBI 177 — Datasets_ExecuteQueriesInGroup

This is group-scoped query execution, not a status-check operation.

Choose PowerBI 177 when: the goal is to run a DAX query against a dataset in a specific group.
Choose this operation when: the goal is to check the sync status of a dataset's read-only replicas in a specific group.
