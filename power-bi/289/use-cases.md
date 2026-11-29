---
plane: PowerBI
spotultra_id: "289"
operation_id: api.powerbi.com.power-bi.datasets.executedaxqueries
capability: semantic-models/dataset-queries/execute-dax-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeDaxQueries
host: api.powerbi.com
is_write: false
document: use-cases
---
# PowerBI 289 — api.powerbi.com.power-bi.datasets.executedaxqueries

## 1. Pulling a large DAX query result efficiently

A data application runs a DAX query against a semantic model in My workspace and consumes the
result as an Apache Arrow IPC stream for efficient, low-overhead ingestion into a downstream
analytics tool.

## 2. Running a parameterized DAX query with row-level security

A service queries a dataset with `effectiveUsername` set to implement row-level security for a
specific end user, retrieving only the rows that user is permitted to see, as an Arrow stream.
