---
plane: PowerBI
spotultra_id: "166"
operation_id: Datasets_BindToGatewayInGroup
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 166 — Datasets_BindToGatewayInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-gateways.json` — the operation located by `"x-spotultra-spotultra-id": "166"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-gateways.json` (spec record)

Binds the specified dataset from the specified workspace to the specified gateway, optionally with a given set of data source IDs. If you don't supply a specific data source ID, the dataset will be bound to the first matching data source in the gateway. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway"]["post"].summary`)
Important: add the API caller principal as a data source user on the gateway. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway"]["post"].description`)
Limitations: only supports the on-premises data gateway. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/bind-to-gateway-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.BindToGateway`, with URI parameters `groupId` (the workspace ID) and `datasetId`.
Request body: `gatewayObjectId`, required, and `datasourceObjectIds`, optional.
Response: `200 OK` with no body.
