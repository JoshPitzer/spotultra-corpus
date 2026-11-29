---
plane: PowerBI
spotultra_id: "290"
operation_id: api.powerbi.com.power-bi.datasets.executedaxqueriesingroup
capability: semantic-models/dataset-queries/execute-dax-queries-in-group
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeDaxQueries
host: api.powerbi.com
is_write: false
document: use-cases
---
# PowerBI 290 — api.powerbi.com.power-bi.datasets.executedaxqueriesingroup

## 1. Querying a workspace-scoped dataset for a reporting pipeline

A reporting pipeline runs a DAX query against a dataset that lives in a specific workspace (not
My workspace) and consumes the result as an Apache Arrow IPC stream.
