---
plane: PowerBI
spotultra_id: "166"
operation_id: Datasets_BindToGatewayInGroup
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 166 — Datasets_BindToGatewayInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation binds a dataset that lives in a specific named group workspace, identified by `groupId`, to an on-premises data gateway, so the dataset can refresh through that gateway. The caller supplies the gateway's ID; if specific data source IDs within that gateway aren't also supplied, the dataset is bound to the first data source in the gateway that matches the dataset's own data source.

This call only supports the on-premises data gateway. The documentation notes that the caller's principal should also be added as a data source user on the gateway for the binding to be usable.

## What it returns or changes

This is a write operation. It changes the dataset's gateway binding within the specified group workspace: after the call, the dataset is associated with the specified gateway (and, if given, specific data source IDs within it) for refresh purposes. The request body is `gatewayObjectId` (required) and an optional `datasourceObjectIds` array. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single dataset within the specified group workspace (`groupId`), not the caller's My workspace. The required delegated scope is `Dataset.ReadWrite.All`. Unlike the My-workspace-scoped variant, this call can also be made by a service principal profile.

## Limitations

Only supports the on-premises data gateway.
