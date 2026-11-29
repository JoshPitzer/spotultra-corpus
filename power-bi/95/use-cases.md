---
plane: PowerBI
spotultra_id: "95"
operation_id: Datasets_BindToGateway
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 95 — Datasets_BindToGateway

## 1. Connecting a new personal dataset to an on-premises gateway

A user builds a dataset in My workspace that reads from an on-premises SQL Server database and needs the dataset to refresh through the on-premises gateway their organization already has installed. This operation binds the dataset to that gateway using its ID.

## 2. Binding to a specific data source within a gateway

A dataset owner's personal dataset needs to use a specific data source registered on a gateway, rather than whichever one matches first. This operation lets them pass `datasourceObjectIds` to bind to that exact data source.

## 3. Re-establishing a gateway binding after a gateway change

A personal dataset's original gateway was decommissioned and replaced with a new one. The owner uses this operation to bind the dataset to the new gateway's ID so scheduled refreshes resume working.
