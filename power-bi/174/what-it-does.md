---
plane: PowerBI
spotultra_id: "174"
operation_id: Datasets_GetDatasourcesInGroup
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 174 — Datasets_GetDatasourcesInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the data sources of a dataset that lives in the workspace identified by `groupId`; Microsoft's reference describes `groupId` only as the workspace ID and does not say whether My workspace can be named here. It reports every data source the dataset connects to, along with each one's type and connection details. Microsoft documents these fields as deprecated: `value[].name`, `value[].connectionString` in the response (marked deprecated and available only for DirectQuery).

This is the read counterpart used to discover exactly which data sources a workspace-owned dataset has and how they're currently configured, before deciding whether and how to change them. It covers many data source types — Analysis Services, Azure Blobs, Excel/File, Extension, Microsoft Exchange, OData, Oracle, Salesforce, SAP HANA, SharePoint, and SQL among others — each surfacing type-appropriate connection fields such as `server`/`database`, `url`, `path`, or `account`/`domain`.

## What it returns or changes

This is a read-only call; it changes no tenant state. The response is an OData-wrapped array (`Datasources`) of `Datasource` entries. Each entry reports `datasourceType`, `connectionDetails` (a type-specific object that may include `server`, `database`, `url`, `path`, `kind`, `account`, `domain`, `emailAddress`, `loginServer`, or `classInfo`), `gatewayId` (the bound gateway, empty if not bound), and `datasourceId` (the bound data source ID, empty if not bound to a gateway).

## Who can call it and at what scope

The results are scoped to a single dataset within the workspace identified by `groupId`. The required delegated scope is `Dataset.ReadWrite.All` or `Dataset.Read.All`. Microsoft's reference says a service principal profile can also call it. The reference for PowerBI 101 (`Datasets_GetDatasources`), the variant that names the dataset by `datasetId` alone, does not mention service principal profiles.

## Limitations

The caller must have Write permissions on the dataset.
