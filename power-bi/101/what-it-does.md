---
plane: PowerBI
spotultra_id: "101"
operation_id: Datasets_GetDatasources
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 101 — Datasets_GetDatasources

## Operation

GET `/v1.0/myorg/datasets/{datasetId}/datasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the data sources of a dataset (semantic model) named by its ID alone. Microsoft's reference says that dataset may be in **My workspace** or in another workspace where the caller holds the needed permissions. It reports every data source the dataset connects to, along with each one's type and connection details. Microsoft documents these fields as deprecated: `value[].name`, `value[].connectionString` in the response (marked deprecated and available only for DirectQuery).

This is the read counterpart used to discover exactly which data sources a dataset has and how they're currently configured, before deciding whether and how to change them. It covers many data source types — Analysis Services, Azure Blobs, Excel/File, Extension, Microsoft Exchange, OData, Oracle, Salesforce, SAP HANA, SharePoint, and SQL among others — each surfacing type-appropriate connection fields such as `server`/`database`, `url`, `path`, or `account`/`domain`.

## What it returns or changes

This is a read-only call; it changes no tenant state. The response is an OData-wrapped array (`Datasources`) of `Datasource` entries. Each entry reports `datasourceType`, `connectionDetails` (a type-specific object that may include `server`, `database`, `url`, `path`, `kind`, `account`, `domain`, `emailAddress`, `loginServer`, or `classInfo`), `gatewayId` (the bound gateway, empty if not bound), and `datasourceId` (the bound data source ID, empty if not bound to a gateway). The deprecated `name` and `connectionString` fields are populated only for DirectQuery data sources.

## Who can call it and at what scope

The results are scoped to a single dataset, named by `datasetId`; Microsoft's reference says it may be in My workspace or in another workspace where the caller holds the needed permissions. The required delegated scope is `Dataset.ReadWrite.All` or `Dataset.Read.All`.

## Limitations

None stated.
