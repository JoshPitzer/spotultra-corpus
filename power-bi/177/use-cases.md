---
plane: PowerBI
spotultra_id: "177"
operation_id: Datasets_ExecuteQueriesInGroup
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 177 — Datasets_ExecuteQueriesInGroup

## 1. Pulling a shared team dataset's numbers into another system

An external reporting system needs the latest regional sales totals from a dataset that lives in the team's shared workspace, and runs a DAX query against it by naming both the workspace and dataset ids.

## 2. Testing a DAX measure against an organizational dataset

A report author validating a DAX expression against a dataset owned by their team's workspace runs the query directly through this operation to inspect the raw result rows before adding the measure to a report.

## 3. Checking row-level security behavior on a workspace dataset

A support engineer troubleshooting an access issue runs a query with `impersonatedUserName` set to the affected user's UPN against a dataset in the relevant workspace, to see exactly what that user's RLS role would return.
