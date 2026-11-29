---
plane: PowerBI
spotultra_id: "177"
operation_id: Datasets_ExecuteQueriesInGroup
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 177 — Datasets_ExecuteQueriesInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-queries.json` — the operation located by `"x-spotultra-spotultra-id": "177"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-queries.json` (spec record)

Executes Data Analysis Expressions (DAX) queries against the provided dataset. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries"]["post"].summary`)
Permissions: the tenant setting "Dataset Execute Queries REST API" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries"]["post"].description`) (under Integration settings) must be enabled. The user must have access to the workspace, and dataset read and build permissions.
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries"]["post"].description`)
Limitations: datasets hosted in Azure Analysis Services, or with a live connection to an on-premises Azure Analysis Services model, aren't supported; one query per API call; one table request per query; maximum of 100,000 rows or 1,000,000 values per query, whichever is hit first; maximum of 15MB of data per query; a limit of 120 query requests per minute per user, regardless of dataset; service principals require the tenant "Allow service principals to use Power BI APIs" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries"]["post"].description`) setting, but are not supported for datasets with RLS or SSO enabled; only DAX queries are supported — MDX, INFO functions, and DMV queries are not.
This operation's own permissions note requires "access to the workspace" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries"]["post"].description`) in addition to dataset permissions, and its path includes a `groupId` segment absent from the sibling "My workspace" operation — confirming this operation is scoped to a dataset inside a specific named group/workspace rather than the caller's own "My Workspace."

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/execute-queries-in-group

DAX query errors result in a response error (such as `DAX query failure`) and a 400 status code. A query requesting more than one table, or more rows than allowed, results in limited data being returned, a response error, and a successful 200 status code. Fully qualified columns are returned as `MyTable[MyColumn]`; renamed or created columns are returned as `[MyNewColumn]`.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries`.
URI parameters: `datasetId` (path, required, string); `groupId` (path, required, string uuid) — the workspace ID.
Request body (`DatasetExecuteQueriesRequest`): `queries` (required, array of `DatasetExecuteQueriesQuery`), `impersonatedUserName` (optional), `serializerSettings` (optional, `includeNulls`).
Response `200 OK` returns `DatasetExecuteQueriesResponse`: `results`, `informationProtectionLabel`, `error`.
