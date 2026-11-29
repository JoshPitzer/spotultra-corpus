---
plane: PowerBI
spotultra_id: "179"
operation_id: Datasets_TriggerQueryScaleOutSyncInGroup
capability: semantic-models/dataset-queries/trigger-query-scale-out-sync
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/queryScaleOut/sync
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

## Commonly confused with

### PowerBI 106 — Datasets_TriggerQueryScaleOutSync

This triggers the identical sync capability, but against "My Workspace" rather than a specific named group, and its path carries no `groupId` segment.

Choose PowerBI 106 when: the dataset is acted on from "My workspace," per that operation's own scope.
Choose this operation when: the dataset lives in a specific named group/workspace.

### PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

This checks status rather than triggering a new sync.

Choose PowerBI 180 when: the goal is only to see the current sync status of a workspace dataset, not to force a new sync.
Choose this operation when: the goal is to force a new sync of a dataset in a specific workspace.

### PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

This is the "My Workspace" status check, not a sync-triggering operation for a specific group.

Choose PowerBI 107 when: the sync status of a "My workspace" dataset needs to be checked, not forced.
Choose this operation when: the goal is to force a new sync of a dataset that lives in a specific named workspace.

### PowerBI 104 — Datasets_ExecuteQueries

This is "My Workspace" query execution, unrelated to scale-out replica sync.

Choose PowerBI 104 when: the goal is to run a DAX query against a "My workspace" dataset.
Choose this operation when: the goal is to force a workspace dataset's read-only replicas to sync, not to query data.

### PowerBI 177 — Datasets_ExecuteQueriesInGroup

This is group-scoped query execution, not a sync-triggering operation.

Choose PowerBI 177 when: the goal is to run a DAX query against a dataset in a specific group.
Choose this operation when: the goal is to force a sync of a dataset's read-only replicas in a specific group.
