---
plane: PowerBI
spotultra_id: "104"
operation_id: Datasets_ExecuteQueries
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 104 — Datasets_ExecuteQueries

## Use this when

- You want to run a DAX query against a dataset by its id, without needing to also know or specify a particular workspace/group in the request.
- You need programmatic query results from a dataset for reporting, testing, or automation, rather than opening it in the Power BI service.
- You want to check a single value, table, or aggregation from a dataset using a DAX expression.
- You need query results returned as if a specific user were viewing the data, using impersonation for row-level security.
- You want control over whether null values appear in the returned result rows.
- You're building an integration that queries a dataset the tenant setting "Dataset Execute Queries REST API" has been enabled for.
