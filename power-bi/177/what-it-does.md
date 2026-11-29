---
plane: PowerBI
spotultra_id: "177"
operation_id: Datasets_ExecuteQueriesInGroup
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 177 — Datasets_ExecuteQueriesInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeQueries` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation executes a Data Analysis Expressions (DAX) query against a Power BI dataset that lives in a specific named group/workspace, addressed by `groupId` together with `datasetId` in the path. The permissions note for this operation requires that the caller have access to that workspace, in addition to dataset read and build permissions.

The caller submits exactly one query per call, containing the DAX text to run. Optionally, the caller can supply the UPN of a user to impersonate for row-level security purposes (ignored if the model isn't RLS-enabled), and serialization settings controlling whether null values are included in the result. Fully qualified result columns are returned as `MyTable[MyColumn]`; columns renamed or created within the query are returned as `[MyNewColumn]`.

A query that asks for more than one result table, or more rows than the operation allows, still returns a 200 status but with limited data and an accompanying error describing the truncation; a DAX syntax or evaluation failure instead returns a 400 status with a `DAX query failure`-style error.

## What it returns or changes

The response is a `DatasetExecuteQueriesResponse`: `results` (an array with one entry per submitted query, each holding `tables` of row data, or an `error`), and `informationProtectionLabel` describing any sensitivity label on the dataset. This operation reads data out of the dataset; it does not modify the dataset's model or its stored data.

## Who can call it and at what scope

The query executes against one dataset that lives in one specific named group/workspace, identified by `groupId` in the path — not the caller's own personal "My Workspace." The caller needs access to that workspace, dataset read and build permissions on the dataset, the delegated scope Dataset.ReadWrite.All or Dataset.Read.All, and the tenant setting "Dataset Execute Queries REST API" must be enabled.

## Limitations

Datasets hosted in Azure Analysis Services, or with a live connection to an on-premises Azure Analysis Services model, aren't supported. One query per API call; one table request per query. Maximum of 100,000 rows or 1,000,000 values per query, whichever is hit first. Maximum of 15MB of data per query. Limit of 120 query requests per minute per user, regardless of dataset. Service principals require the tenant "Allow service principals to use Power BI APIs" setting and aren't supported for datasets with RLS or SSO enabled. Only DAX queries are supported — MDX, INFO functions, and DMV queries are not.
