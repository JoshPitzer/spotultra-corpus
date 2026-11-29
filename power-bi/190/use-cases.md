---
plane: PowerBI
spotultra_id: "190"
operation_id: Datasets_PostRowsInGroup
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 190 — Datasets_PostRowsInGroup

## 1. Streaming shared sensor data into a team's push dataset

An IoT ingestion service collecting readings for a departmental dashboard posts each new batch of readings as rows into a push-dataset table living in the team's workspace, with each row's key-value pairs matching the table's columns.

## 2. Appending daily sales records to a workspace-owned rolling dataset

A nightly job that has calculated the day's sales figures for a shared reporting workspace posts those rows to the workspace's push-dataset table, adding to its history without disturbing existing rows.

## 3. Batch-loading validated records into a team dataset

After confirming a workspace's push-dataset table columns, a service posts a batch of new records matching those columns in a single request, adding them all to that workspace's table at once.
