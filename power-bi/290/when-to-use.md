---
plane: PowerBI
spotultra_id: "290"
operation_id: api.powerbi.com.power-bi.datasets.executedaxqueriesingroup
capability: semantic-models/dataset-queries/execute-dax-queries-in-group
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeDaxQueries
host: api.powerbi.com
is_write: false
document: when-to-use
---
# PowerBI 290 — api.powerbi.com.power-bi.datasets.executedaxqueriesingroup

## Use this when

- You want to run a DAX query against a dataset in a specific workspace and receive the result as an Apache Arrow stream rather than JSON.
- You are working with a large result set where Arrow's binary format is more efficient than JSON.
- The dataset lives in a workspace (group), not My workspace — for that, use the My-workspace counterpart.
