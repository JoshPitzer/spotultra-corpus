---
plane: PowerBI
spotultra_id: "104"
operation_id: Datasets_ExecuteQueries
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 104 — Datasets_ExecuteQueries

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-queries.json` — the operation located by `"x-spotultra-spotultra-id": "104"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-queries.json` (spec record)

Executes Data Analysis Expressions (DAX) queries against the provided dataset. The dataset must reside in **My workspace** or another workspace. (`paths["/v1.0/myorg/datasets/{datasetId}/executeQueries"]["post"].summary`)
Permissions: the tenant setting "Dataset Execute Queries REST API" (`paths["/v1.0/myorg/datasets/{datasetId}/executeQueries"]["post"].description`) (under Integration settings) must be enabled. The user must have dataset read and build permissions.
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/executeQueries"]["post"].description`)
Limitations: datasets hosted in Azure Analysis Services, or with a live connection to an on-premises Azure Analysis Services model, aren't supported; one query per API call; one table request per query; maximum of 100,000 rows or 1,000,000 values per query, whichever is hit first; maximum of 15MB of data per query; a limit of 120 query requests per minute per user, regardless of dataset; service principals require the tenant "Allow service principals to use Power BI APIs" (`paths["/v1.0/myorg/datasets/{datasetId}/executeQueries"]["post"].description`) setting, but are not supported for datasets with RLS or SSO enabled; only DAX queries are supported — MDX, INFO functions, and DMV queries are not.
The operation's summary explicitly states the dataset "must reside in **My workspace** or another workspace" (`paths["/v1.0/myorg/datasets/{datasetId}/executeQueries"]["post"].summary`) and the path carries no `groupId` segment, confirming this operation addresses the dataset directly by id without naming a specific group — distinct from the group-scoped sibling operation whose path includes `groupId`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/execute-queries

DAX query errors result in a response error (such as `DAX query failure`) and a 400 status code. A query requesting more than one table, or more rows than allowed, results in limited data being returned, a response error, and a successful 200 status code. Fully qualified columns are returned as `MyTable[MyColumn]`; renamed or created columns are returned as `[MyNewColumn]`.
Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/executeQueries`.
URI parameter: `datasetId` (path, required, string).
Request body (`DatasetExecuteQueriesRequest`): `queries` (required, array of `DatasetExecuteQueriesQuery`, each with a `query` DAX string), `impersonatedUserName` (optional, UPN, ignored if the model isn't RLS-enabled), `serializerSettings` (optional, `includeNulls`).
Response `200 OK` returns `DatasetExecuteQueriesResponse`: `results` (array, one per query, each with `tables` of `rows`), `informationProtectionLabel`, and `error`.
