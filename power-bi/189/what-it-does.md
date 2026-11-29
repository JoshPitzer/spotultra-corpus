---
plane: PowerBI
spotultra_id: "189"
operation_id: Datasets_DeleteRowsInGroup
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 189 — Datasets_DeleteRowsInGroup

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation deletes every row from one named table of a push dataset located in a specific named workspace (group), identified by `groupId`, `datasetId`, and `tableName` together. It has the same full-clear behavior as the My Workspace variant — no filtering, no request body, and the table's schema is untouched. It only works against push datasets.

## What it returns or changes

Removes all rows from the named table in that workspace's dataset; the table's schema remains. Returns 200 OK with no response body.

## Who can call it and at what scope

Scoped to one named table in one push dataset inside the workspace identified by `groupId`. Requires the `Dataset.ReadWrite.All` delegated scope — the same scope stated for the My Workspace variant.

## Limitations

Push datasets only. No rate limit or pagination behavior is stated.
