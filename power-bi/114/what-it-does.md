---
plane: PowerBI
spotultra_id: "114"
operation_id: Datasets_GetTables
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 114 — Datasets_GetTables

## Operation

GET `/v1.0/myorg/datasets/{datasetId}/tables` — PowerBI plane, `api.powerbi.com`.

## What it does

Lists tables in an accessible push dataset by dataset ID. The documented route describes My Workspace; live verification also accepted a push dataset independently verified in a named workspace. The request has no workspace ID. This observed support does not grant access to datasets the caller cannot otherwise read. Only push datasets are supported.

## What it returns or changes

Returns a `Tables` object with an optional `value` array of table records. A table has `name`; `columns`, `rows`, `measures`, `isHidden`, `description`, and `source` may be omitted. In particular, a successful list can return only a table name and an empty source array. Do not rely on this call to supply full column or measure definitions. This is a read and changes nothing.

## Who can call it and at what scope

Requires the `Dataset.ReadWrite.All` or `Dataset.Read.All` delegated scope and access to the target push dataset. Named-workspace support was verified for an accessible synthetic push dataset; arbitrary cross-workspace access is not established. Use PowerBI 187 when an explicit workspace ID is needed.

## Limitations

This API call only supports push datasets, per the Push datasets limitations documentation. No rate limit or pagination behavior is stated in the spec or documentation.
