---
plane: PowerBI
spotultra_id: "99"
operation_id: Datasets_UpdateDatasources
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 99 — Datasets_UpdateDatasources

## Use this when

- You own a dataset in your own My workspace and need to point it at a new server or database that has the same schema as the old one — for example, moving from a test SQL Server to a production one.
- Your dataset in My workspace connects to an Azure Analysis Services, Azure Synapse, OData, SharePoint, Teradata, or SAP HANA source, and the connection endpoint has changed (a renamed server, a moved database, a new URL).
- You're migrating a dataset's supported data source to a new environment without rebuilding the report or the dataset's model.
- You've set up enhanced dataset metadata and want to swap a data source's connection details, then refresh the dataset to pull data from the new location.
- You need to update the connection details for a specific data source out of several the dataset uses, by identifying it with its current type and connection details.
