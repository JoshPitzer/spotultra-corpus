---
plane: PowerBI
spotultra_id: "289"
operation_id: api.powerbi.com.power-bi.datasets.executedaxqueries
capability: semantic-models/dataset-queries/execute-dax-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeDaxQueries
host: api.powerbi.com
is_write: false
document: disambiguation
---
# PowerBI 289 — api.powerbi.com.power-bi.datasets.executedaxqueries

## Commonly confused with

### PowerBI 290 — api.powerbi.com.power-bi.datasets.executedaxqueriesingroup

This operation targets a dataset in My workspace; sibling power-bi/290 targets a dataset inside
a specific workspace (group).

Choose Power BI 290 when: the dataset lives in a specific workspace, not My workspace.
Choose this operation when: the dataset lives in My workspace.

### PowerBI 104 — Datasets_ExecuteQueries

This operation returns the DAX query result as a binary Apache Arrow IPC stream; sibling
power-bi/104 (executeQueries) returns the same kind of DAX query result as JSON instead. They
are different operations and share no request or response schema.

Choose PowerBI 104 when: you want a JSON result set.
Choose this operation when: you want the result as an Arrow IPC stream, typically for large or performance-sensitive result sets.
