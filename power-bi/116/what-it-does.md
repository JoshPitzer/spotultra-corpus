---
plane: PowerBI
spotultra_id: "116"
operation_id: Datasets_DeleteRows
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 116 — Datasets_DeleteRows

## Operation

DELETE `/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation deletes every row of data currently stored in one named table of a push dataset in the caller's own My Workspace. It is a full clear of that table's rows — there is no filtering, no way to delete a subset, and no request body; the target is identified entirely by `datasetId` and `tableName` in the path. It does not touch the table's schema (columns, measures) — only the row data is removed. It only works against push datasets.

## What it returns or changes

Removes all rows from the named table; the table itself, its columns, and its measures remain defined. On success, it returns 200 OK with no response body or schema.

## Who can call it and at what scope

Scoped to one named table in one push dataset in the caller's own My Workspace. Requires the `Dataset.ReadWrite.All` delegated scope.

## Limitations

Push datasets only, per the linked Push datasets limitations documentation. No rate limit or pagination behavior is stated; the response carries no schema.
