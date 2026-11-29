---
plane: PowerBI
spotultra_id: "117"
operation_id: Datasets_PostRows
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 117 — Datasets_PostRows

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation appends new data rows to one named table of a push dataset in the caller's own My Workspace. The request body carries a `rows` array, where each element is a set of key-value pairs matching the table's existing column names; Power BI adds each of these as a new row without touching existing rows or the table's schema. It only works against push datasets, and per the linked Power BI REST API limitations, is subject to the general limitations documented for this call family.

## What it returns or changes

Adds the supplied rows to the table's existing data; nothing about the table's schema, existing rows, or metadata changes. Returns 200 OK with no response body or schema.

## Who can call it and at what scope

Scoped to one named table in one push dataset in the caller's own My Workspace. Requires the `Dataset.ReadWrite.All` delegated scope.

## Limitations

Push datasets only. See the Power BI REST API limitations documentation for the broader limitations that apply to this call. No further rate limit or pagination specifics are stated.
