---
plane: PowerBI
spotultra_id: "174"
operation_id: Datasets_GetDatasourcesInGroup
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 174 — Datasets_GetDatasourcesInGroup

## Use this when

- You need to see exactly which data sources a dataset in a specific team or shared workspace connects to before making any changes.
- You want to find the current server, database, URL, or other connection details of a workspace dataset's data source, for example to confirm a migration completed correctly.
- You need a data source's exact type and connection details to build the `datasourceSelector` required by an update-datasources-in-group call.
- You're building an automation with a service principal that first needs to read a workspace dataset's data sources before updating them.
- You're auditing what a workspace-owned dataset connects to, across data source types such as SQL, SharePoint, OData, Analysis Services, or Salesforce.
