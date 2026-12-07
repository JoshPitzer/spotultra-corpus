---
plane: PowerBI
spotultra_id: "101"
operation_id: Datasets_GetDatasources
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 101 — Datasets_GetDatasources

## Use this when

- You need to see exactly which data sources a dataset, in My workspace or another workspace, connects to before making any changes.
- You want to find the current server, database, URL, or other connection details of a personal dataset's data source, for example to confirm a migration completed correctly.
- You need a data source's exact type and connection details to build the `datasourceSelector` required by an update-datasources call.
- You want to check whether a dataset's data source is currently bound to a gateway, using the `gatewayId` and `datasourceId` fields.
- You're auditing what a personal dataset connects to, across data source types such as SQL, SharePoint, OData, Analysis Services, or Salesforce.
