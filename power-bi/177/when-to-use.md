---
plane: PowerBI
spotultra_id: "177"
operation_id: Datasets_ExecuteQueriesInGroup
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 177 — Datasets_ExecuteQueriesInGroup

## Use this when

- You want to run a DAX query against a dataset that lives in a specific named workspace/group.
- You need programmatic query results from a shared team or organizational dataset, rather than one in your own personal workspace.
- You want to check a single value, table, or aggregation from a workspace dataset using a DAX expression.
- You need query results returned as if a specific user were viewing the data, using impersonation for row-level security, against a dataset in a specific group.
- You're building an integration that queries datasets across specific workspaces the tenant setting "Dataset Execute Queries REST API" has been enabled for.
