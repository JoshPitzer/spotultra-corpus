---
plane: PowerBI
spotultra_id: "190"
operation_id: Datasets_PostRowsInGroup
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 190 — Datasets_PostRowsInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation appends new data rows to one named table of a push dataset located in a specific named workspace (group), identified together by `groupId`, `datasetId`, and `tableName`. It has the same behavior as the My Workspace variant: the request body's `rows` array supplies key-value objects matching the table's columns, and Power BI adds each as a new row without altering existing data or schema. It only works against push datasets.

## What it returns or changes

Adds the supplied rows to that workspace's table; existing rows and schema are untouched. Returns 200 OK with no response body.

## Who can call it and at what scope

Scoped to one named table in one push dataset inside the workspace identified by `groupId`. Requires the `Dataset.ReadWrite.All` delegated scope — the same scope stated for the My Workspace variant.

## Limitations

Push datasets only. See the Power BI REST API limitations documentation. No further rate limit or pagination details are stated.
