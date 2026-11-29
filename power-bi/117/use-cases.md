---
plane: PowerBI
spotultra_id: "117"
operation_id: Datasets_PostRows
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 117 — Datasets_PostRows

## 1. Streaming live sensor readings into a personal push dataset

An IoT application collecting sensor readings pushes each new batch of readings as rows into a push-dataset table in the developer's My Workspace, with each row's key-value pairs matching the table's columns.

## 2. Appending daily sales records to a rolling dataset

A nightly script that has just calculated the day's sales figures posts those rows to an existing push-dataset table, adding to the table's history without disturbing rows already there.

## 3. Batch-loading a set of new records after validating the schema

After confirming a push-dataset table's column names and types, a developer posts a batch of new records matching those columns in a single request, adding them all to the table at once.
