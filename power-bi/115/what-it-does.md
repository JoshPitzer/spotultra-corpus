---
plane: PowerBI
spotultra_id: "115"
operation_id: Datasets_PutTable
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 115 — Datasets_PutTable

## Operation

PUT `/v1.0/myorg/datasets/{datasetId}/tables/{tableName}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation replaces the metadata and schema of one named table inside a push dataset in the caller's own My Workspace. The caller supplies the table's full definition in the request body — `name` and `columns` are required, with optional `description`, `isHidden` flag, `measures`, `rows`, and `source` — and Power BI overwrites the existing table definition with what is supplied. This is a full replace of the table's structure, not an incremental patch: the body's `columns` array becomes the new column set for that table. It only works against push datasets.

## What it returns or changes

Changes the schema and metadata of the named table in the specified push dataset to whatever the request body describes. On success, it returns 200 with a `TableResponse` object in the response — the documented sample response shows just the table's `name` coming back. This is a write: calling it can add, remove, or redefine columns and measures on an existing table.

## Who can call it and at what scope

Scoped to a single named table in one push dataset in the caller's own My Workspace. Requires the `Dataset.ReadWrite.All` delegated scope.

## Limitations

Push datasets only. No rate limit or pagination behavior is stated in the spec or documentation.

The successful response may omit `columns` even though the request requires them. Missing response columns do not indicate that the applied table has no columns.
