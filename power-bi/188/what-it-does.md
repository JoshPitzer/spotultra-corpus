---
plane: PowerBI
spotultra_id: "188"
operation_id: Datasets_PutTableInGroup
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 188 — Datasets_PutTableInGroup

## Operation

PUT `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation replaces the metadata and schema of one named table inside a push dataset located in a specific named workspace (group), identified together by `groupId`, `datasetId`, and `tableName`. It has the same full-replace behavior as the My Workspace variant: the request body's `columns` array becomes the new column set, with required `name` and `columns` fields and optional `description`, `isHidden`, `measures`, `rows`, `source`. It only works on push datasets.

## What it returns or changes

Changes the schema and metadata of the named table in that workspace's dataset to the request body's contents. Returns 200 with a `Table` object — the documented sample response shows just the table's `name`.

## Who can call it and at what scope

Scoped to one named table in one push dataset inside the workspace identified by `groupId` — not My Workspace, not tenant-wide. Requires the `Dataset.ReadWrite.All` delegated scope, per both the spec and documentation — the same scope requirement stated for the My Workspace variant.

## Limitations

Push datasets only. No rate limit or pagination behavior is stated.

The successful response may omit `columns` even though the request requires them. Missing response columns do not indicate that the applied table has no columns.
