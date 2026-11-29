---
plane: PowerBI
spotultra_id: "177"
operation_id: Datasets_ExecuteQueriesInGroup
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 177 — Datasets_ExecuteQueriesInGroup

## Commonly confused with

### PowerBI 104 — Datasets_ExecuteQueries

This executes the identical query-execution capability, but against the caller's own "My Workspace" rather than a specific named group, and its path carries no `groupId` segment.

Choose PowerBI 104 when: the dataset can be addressed by its id alone, without naming a specific group/workspace.
Choose this operation when: the dataset lives in a specific named group/workspace, and workspace access is part of the permission check.

### PowerBI 106 — Datasets_TriggerQueryScaleOutSync

This triggers scale-out sync of read-only replicas rather than executing a DAX query.

Choose PowerBI 106 when: the goal is to force a dataset's replicas to catch up to the latest data, not to query the data.
Choose this operation when: the goal is to run a DAX query and get back result rows.

### PowerBI 107 — Datasets_GetQueryScaleOutSyncStatus

This checks the sync status of a dataset's read-only query replicas rather than executing a DAX query.

Choose PowerBI 107 when: the goal is to see whether a dataset's replicas are caught up, not to query the data.
Choose this operation when: the goal is to run a DAX query against a dataset in a specific group.

### PowerBI 179 — Datasets_TriggerQueryScaleOutSyncInGroup

This is the group-scoped variant of triggering scale-out sync, not a query-execution operation.

Choose PowerBI 179 when: a dataset's read-only replicas in a specific group need to be synced.
Choose this operation when: the goal is to run a DAX query against a dataset in a specific group.

### PowerBI 180 — Datasets_GetQueryScaleOutSyncStatusInGroup

This is the group-scoped variant of checking scale-out sync status, not a query-execution operation.

Choose PowerBI 180 when: the sync status of a dataset's replicas in a specific group needs to be checked.
Choose this operation when: the goal is to run a DAX query against a dataset in a specific group.
