---
plane: PowerBI
spotultra_id: "188"
operation_id: Datasets_PutTableInGroup
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 188 — Datasets_PutTableInGroup

## 1. Adding a new column to a team push-dataset table's schema

A team maintains a shared push dataset in a departmental workspace and needs to add a new column to one of its tables. Submitting the table's full definition with `groupId`, `datasetId`, and `tableName`, including the updated `columns` array, replaces that table's schema.

## 2. Hiding a table in a shared workspace's push dataset

An administrator managing a push dataset in a team workspace wants to hide an internal staging table from report authors. Submitting the table definition with `isHidden` set to true updates that table's visibility in the specified workspace.

## 3. Redefining a measure on a shared dataset's table

A team updating a shared push dataset's calculation logic needs to change a DAX measure's expression on one of its tables. Submitting the full table definition, including the updated `measures` array, to the workspace-scoped endpoint replaces the measure definitions.
