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

This operation lists the tables that exist within one push dataset located in the caller's own My Workspace. Given a dataset ID, it returns every table defined in that dataset, each with its schema as currently defined — table name, columns, and their data types. It only works against push datasets, one of the API-created dataset types built for programmatically streaming or batching rows into Power BI; it is not usable against datasets built from Power BI Desktop reports, imported files, or DirectQuery/live-connected sources.

Because it is a My Workspace-scoped call, no group or workspace ID is part of the request — the caller's identity determines which workspace's datasets are visible, and the operation looks only inside the caller's own personal workspace.

## What it returns or changes

On success it returns a `Tables` object: `@odata.context` and a `value` array of `Table` objects. Each `Table` carries `name`, `columns` (array of `Column`: `name`, `dataType`, and optional `formatString`, `sortByColumn`, `dataCategory`, `isHidden`, `summarizeBy`), and can also carry `rows`, `measures`, `isHidden`, `description`, and `source`. This is a read; nothing about the dataset changes. There are no optional parameters beyond the required `datasetId` path segment.

## Who can call it and at what scope

Scoped to a single push dataset in the caller's own My Workspace; it does not return tables tenant-wide or from other users' workspaces. Requires the `Dataset.ReadWrite.All` or `Dataset.Read.All` delegated scope.

## Limitations

This API call only supports push datasets, per the Push datasets limitations documentation. No rate limit or pagination behavior is stated in the spec or documentation.
