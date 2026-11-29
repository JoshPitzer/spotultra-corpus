---
plane: PowerBI
spotultra_id: "104"
operation_id: Datasets_ExecuteQueries
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 104 — Datasets_ExecuteQueries

## 1. Pulling a quick aggregate for an external report

An external system needs the latest sales total from a Power BI dataset and runs a single DAX `EVALUATE` query against the dataset by its id to get that value back as JSON.

## 2. Checking data as a specific user would see it

Before troubleshooting a row-level-security issue, a support engineer runs a query with `impersonatedUserName` set to the affected user's UPN, to see exactly the rows that user's RLS role permits.

## 3. Testing a DAX expression before building it into a report

A report author wants to verify a DAX measure returns the expected values before adding it to a Power BI report, and runs it directly against the dataset using this operation to inspect the raw result rows.
