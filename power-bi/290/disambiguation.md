---
plane: PowerBI
spotultra_id: "290"
operation_id: api.powerbi.com.power-bi.datasets.executedaxqueriesingroup
capability: semantic-models/dataset-queries/execute-dax-queries-in-group
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeDaxQueries
host: api.powerbi.com
is_write: false
document: disambiguation
---
# PowerBI 290 — api.powerbi.com.power-bi.datasets.executedaxqueriesingroup

## Commonly confused with

### PowerBI 289 — api.powerbi.com.power-bi.datasets.executedaxqueries

This operation targets a dataset inside a specific workspace (group); sibling power-bi/289
targets a dataset in My workspace instead.

Choose Power BI 289 when: the dataset lives in My workspace.
Choose this operation when: the dataset lives in a specific workspace.

### PowerBI 177 — Datasets_ExecuteQueriesInGroup

This operation returns the DAX query result as a binary Apache Arrow IPC stream; sibling
power-bi/177 (executeQueriesInGroup) returns the same kind of DAX query result as JSON instead.
They are different operations and share no request or response schema.

Choose PowerBI 177 when: you want a JSON result set.
Choose this operation when: you want the result as an Arrow IPC stream.
