---
plane: PowerBI
spotultra_id: "289"
operation_id: api.powerbi.com.power-bi.datasets.executedaxqueries
capability: semantic-models/dataset-queries/execute-dax-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeDaxQueries
host: api.powerbi.com
is_write: false
document: when-to-use
---
# PowerBI 289 — api.powerbi.com.power-bi.datasets.executedaxqueries

## Use this when

- You want to run a DAX query against a dataset in My workspace and receive the result as an Apache Arrow stream rather than JSON.
- You are working with a large result set where Arrow's binary format is more efficient than JSON.
- The dataset does not require workspace (group) scoping — for that, use the in-group counterpart.
