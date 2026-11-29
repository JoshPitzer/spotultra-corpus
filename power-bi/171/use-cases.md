---
plane: PowerBI
spotultra_id: "171"
operation_id: Datasets_UpdateDatasourcesInGroup
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 171 — Datasets_UpdateDatasourcesInGroup

## 1. Promoting a shared team dataset from test to production SQL Server

A dataset owner published a dataset to a team workspace against a test SQL Server database and now needs it to point at the production server, which has the identical table schema. This operation updates the SQL data source's server and database in that workspace without rebuilding the dataset.

## 2. Automating data source migration with a service principal

An automation process running under a service principal needs to repoint a workspace-owned dataset's Azure Synapse data source to a new Synapse workspace as part of a scheduled environment migration. This operation, which supports service principal callers, performs the update against the dataset in its group workspace.

## 3. Repointing a SharePoint data source after a site move

A SharePoint list backing a workspace dataset has moved to a new site URL. The dataset owner uses this operation to update the SharePoint data source's connection URL to the new location for the dataset in that specific workspace.
