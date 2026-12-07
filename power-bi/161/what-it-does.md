---
plane: PowerBI
spotultra_id: "161"
operation_id: Datasets_PostDatasetInGroup
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 161 — Datasets_PostDatasetInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets` — PowerBI plane, `api.powerbi.com`.

## What it does

Creates a new dataset in a specific, named Power BI workspace (a "group", identified by `groupId`), using Power BI's classic REST API. Like its My-Workspace counterpart, this call only supports **push datasets**: the schema — tables, columns, optional relationships and measures — is defined directly in the request body, and data rows are pushed into the dataset later, rather than the dataset being built from an uploaded semantic model definition. Microsoft documents these fields as deprecated: `users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `datasources[].name`, `datasources[].connectionString` in the request body (marked deprecated and available only for DirectQuery).

An optional `defaultRetentionPolicy` query parameter controls how much pushed data is retained over time (`None` keeps everything; `basicFIFO` rolls off older data).

## What it returns or changes

Creates a new dataset inside the named workspace and changes tenant state by adding it. The response (201 Created or 202 Accepted) returns a `Dataset` object; the documented example includes `id`, `name`, and `defaultRetentionPolicy`.

## Who can call it and at what scope

The effect is scoped to the specific workspace identified by `groupId`, not My Workspace. The required scope is `Dataset.ReadWrite.All`.

## Limitations

This call only supports push datasets; it cannot create datasets connected to Azure Analysis Services, on-premises data, or other live-connection/import sources. See the Push datasets limitations documentation for the complete list of restrictions.
