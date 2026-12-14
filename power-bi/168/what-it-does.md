---
plane: PowerBI
spotultra_id: "168"
operation_id: Datasets_GetGatewayDatasourcesInGroup
capability: semantic-models/dataset-gateways/get-bound-gateway-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the gateway data sources currently bound to a dataset in a specific named group workspace, identified by `groupId` — the data sources the dataset is already connected through, via an on-premises gateway, rather than candidates it could bind to. Each entry describes one bound data source, including which gateway it belongs to and how its credentials are configured. Deprecated: Microsoft marks this operation as deprecated and states no retirement date. Use power-bi/174 (`Datasets_GetDatasourcesInGroup`) instead.

The Microsoft documentation marks this specific call as deprecated, directing callers to the Get Datasources In Group operation instead.

## What it returns or changes

This is a read-only call; it changes no tenant state. The response is an OData-wrapped array (`GatewayDatasources`) of `GatewayDatasource` entries. Each entry reports the data source's `id`, its `gatewayId`, `datasourceName`, `datasourceType`, `connectionDetails` (as a JSON string), `credentialType` (one of Basic, Windows, Anonymous, OAuth2, Key, SAS, or KeyPair), and `credentialDetails` (including whether end-user OAuth2 credentials are used for single sign-on in DirectQuery mode).

## Who can call it and at what scope

The results are scoped to a single dataset within the specified group workspace (`groupId`), not the caller's My workspace. The required delegated scope is `Dataset.ReadWrite.All` or `Dataset.Read.All`.

## Limitations

The Microsoft documentation states this API call is deprecated in favor of Get Datasources In Group.

Deprecated: Microsoft marks this operation as deprecated and states no retirement date. Use power-bi/174 (`Datasets_GetDatasourcesInGroup`) instead.

Credential fields are optional in the response. A successful bound-source record may omit `credentialType`; its absence does not mean the request failed or that credentials are unconfigured.
