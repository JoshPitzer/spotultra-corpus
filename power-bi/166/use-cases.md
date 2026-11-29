---
plane: PowerBI
spotultra_id: "166"
operation_id: Datasets_BindToGatewayInGroup
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 166 — Datasets_BindToGatewayInGroup

## 1. Connecting a team-owned dataset to an on-premises gateway

A dataset published to a team workspace reads from an on-premises SQL Server database and needs to refresh through the organization's on-premises gateway. This operation binds the dataset in that workspace to the gateway using its ID.

## 2. Automating gateway binding across many workspace datasets

An administrator scripts a service-principal-driven process that binds newly published workspace datasets to the correct gateway automatically. This operation, which supports service principal callers, performs each binding.

## 3. Re-establishing a gateway binding after a gateway change

A workspace dataset's original gateway was decommissioned and replaced with a new one. An admin uses this operation to bind the dataset to the new gateway's ID so scheduled refreshes resume working.
