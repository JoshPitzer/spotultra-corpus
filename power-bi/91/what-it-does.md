---
plane: PowerBI
spotultra_id: "91"
operation_id: Datasets_PostDataset
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 91 — Datasets_PostDataset

## Operation

POST `/v1.0/myorg/datasets` — PowerBI plane, `api.powerbi.com`.

## What it does

Creates a new dataset in the caller's own My Workspace, using Power BI's classic REST API. This call only supports **push datasets** — datasets whose schema (tables, columns, and optionally relationships and measures) is defined directly in the request body, and into which data rows are later pushed programmatically, rather than a semantic model built from a TMDL/TMSL definition or connected to an external data source through Power BI Desktop. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `datasources[].name`, `datasources[].connectionString` in the request body (marked deprecated and available only for DirectQuery).

The request describes the dataset's schema: a name, one or more tables (each with column names and data types), and optionally relationships between tables and DAX measures. An optional `defaultRetentionPolicy` query parameter controls how much pushed data is retained (`None` keeps all rows, `basicFIFO` keeps only the most recent data on a rolling basis).

## What it returns or changes

Creates a new dataset in the caller's My Workspace and changes tenant state by adding it. The response (201 Created or 202 Accepted) returns a `Dataset` object; the documented example includes `id`, `name`, and `defaultRetentionPolicy`.

## Who can call it and at what scope

The new dataset is created in the caller's own My Workspace — there's no way to target a different workspace with this call. The required scope is `Dataset.ReadWrite.All`.

## Limitations

This call only supports push datasets; it cannot create datasets connected to Azure Analysis Services, on-premises data, or other live-connection/import sources. See the Push datasets limitations documentation for the complete list of restrictions.
