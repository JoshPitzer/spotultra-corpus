---
plane: PowerBI
spotultra_id: "99"
operation_id: Datasets_UpdateDatasources
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 99 — Datasets_UpdateDatasources

## 1. Promoting a dataset from test to production SQL Server

A dataset owner built a dataset in My workspace against a test SQL Server database and now needs it to point at the production server, which has the identical table schema. This operation updates the SQL data source's server and database to the production values without rebuilding the dataset.

## 2. Repointing a SharePoint data source after a site move

A SharePoint list backing a personal dataset has moved to a new site URL. The dataset owner uses this operation to update the SharePoint data source's connection URL to the new location, keeping the rest of the dataset unchanged.

## 3. Redirecting an Azure Synapse connection to a new workspace

A personal dataset connects to an Azure Synapse data source that is being migrated to a new Synapse workspace with the same schema. The owner calls this operation to swap the Azure Synapse connection details to the new endpoint so the dataset continues to refresh correctly.
