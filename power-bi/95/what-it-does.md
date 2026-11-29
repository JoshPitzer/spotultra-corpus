---
plane: PowerBI
spotultra_id: "95"
operation_id: Datasets_BindToGateway
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 95 — Datasets_BindToGateway

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/Default.BindToGateway` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation binds a dataset that lives in the caller's own **My workspace** to an on-premises data gateway, so the dataset can refresh through that gateway. The caller supplies the gateway's ID; if the caller doesn't also supply specific data source IDs within that gateway, the dataset is bound to the first data source in the gateway that matches the dataset's own data source.

This call only supports the on-premises data gateway — it does not apply to other gateway types. The documentation notes that the caller's principal should also be added as a data source user on the gateway for the binding to be usable.

## What it returns or changes

This is a write operation. It changes the dataset's gateway binding: after the call, the dataset is associated with the specified gateway (and, if given, specific data source IDs within it) for refresh purposes. The request body is `gatewayObjectId` (required) and an optional `datasourceObjectIds` array. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single dataset in the caller's own My workspace. The required delegated scope is `Dataset.ReadWrite.All`.

## Limitations

Only supports the on-premises data gateway.
