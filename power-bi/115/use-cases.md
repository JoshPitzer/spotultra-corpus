---
plane: PowerBI
spotultra_id: "115"
operation_id: Datasets_PutTable
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 115 — Datasets_PutTable

## 1. Adding a new column to a push-dataset table's schema

A developer needs to add a new text column to an existing push-dataset table without recreating the whole dataset. Submitting the table's full definition — its name plus the updated `columns` array including the new column — replaces the table's schema with the new structure.

## 2. Updating a table's description and visibility

Someone maintaining a push dataset wants to mark a table as hidden and add a description explaining its purpose. Submitting the table definition with `isHidden` set to true and a `description` string updates that table's metadata.

## 3. Redefining measures on a push-dataset table

A team evolving their streaming dataset needs to change the DAX expression of a measure defined on one of its tables. Submitting the table's full definition, including the updated `measures` array, replaces the table's measure definitions with the new ones.
