---
plane: PowerBI
spotultra_id: "171"
operation_id: Datasets_UpdateDatasourcesInGroup
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 171 — Datasets_UpdateDatasourcesInGroup

## Use this when

- You own a dataset in a team or shared workspace and need to point it at a new server or database that has the same schema as the old one.
- A dataset in a specific group workspace connects to an Azure Analysis Services, Azure Synapse, OData, SharePoint, Teradata, or SAP HANA source, and the connection endpoint has changed.
- You're automating a data source migration for a workspace-owned dataset using a service principal, without rebuilding the dataset.
- You've set up enhanced dataset metadata on a workspace dataset and want to swap a data source's connection details, then refresh the dataset to pull data from the new location.
- You need to update the connection details for a specific data source among several the workspace dataset uses, by identifying it with its current type and connection details.
