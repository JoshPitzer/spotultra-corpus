---
plane: PowerBI
spotultra_id: "104"
operation_id: Datasets_ExecuteQueries
capability: semantic-models/dataset-queries/execute-queries
method: POST
path: /v1.0/myorg/datasets/{datasetId}/executeQueries
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 104 — Datasets_ExecuteQueries

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/executeQueries` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation executes a Data Analysis Expressions (DAX) query directly against a Power BI dataset, addressed only by its `datasetId` with no workspace/group segment in the path — Microsoft's documentation states the dataset targeted "must reside in My workspace or another workspace," meaning the dataset can live in either the caller's own personal workspace or a group workspace the caller can otherwise reach by this same id-only path.

The caller submits exactly one query per call, containing the DAX text to run. Optionally, the caller can supply the UPN of a user to impersonate for row-level security purposes (ignored if the model isn't RLS-enabled), and serialization settings controlling whether null values are included in the result. Fully qualified result columns are returned as `MyTable[MyColumn]`; columns renamed or created within the query are returned as `[MyNewColumn]`.

A query that asks for more than one result table, or more rows than the operation allows, still returns a 200 status but with limited data and an accompanying error describing the truncation; a DAX syntax or evaluation failure instead returns a 400 status with a `DAX query failure`-style error.

## What it returns or changes

The response is a `DatasetExecuteQueriesResponse`: `results` (an array with one entry per submitted query, each holding `tables` of row data, or an `error`), and `informationProtectionLabel` describing any sensitivity label on the dataset. This operation reads data out of the dataset; it does not modify the dataset's model or its stored data.

## Who can call it and at what scope

The query executes against one dataset, identified only by `datasetId`, which the summary describes as residing in "My workspace or another workspace" — i.e. this call does not require naming a specific group in the path. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All, dataset read and build permissions, and the tenant setting "Dataset Execute Queries REST API" must be enabled.

## Limitations

Datasets hosted in Azure Analysis Services, or with a live connection to an on-premises Azure Analysis Services model, aren't supported. One query per API call; one table request per query. Maximum of 100,000 rows or 1,000,000 values per query, whichever is hit first. Maximum of 15MB of data per query. Limit of 120 query requests per minute per user, regardless of dataset. Service principals require the tenant "Allow service principals to use Power BI APIs" setting and aren't supported for datasets with RLS or SSO enabled. Only DAX queries are supported — MDX, INFO functions, and DMV queries are not.
