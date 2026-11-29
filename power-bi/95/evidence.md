---
plane: PowerBI
spotultra_id: "95"
operation_id: Datasets_BindToGateway
capability: semantic-models/dataset-gateways/bind-to-gateway
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.BindToGateway
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 95 — Datasets_BindToGateway

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-gateways.json` — the operation located by `"x-spotultra-spotultra-id": "95"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-gateways.json` (spec record)

Binds the specified dataset from **My workspace** to the specified gateway, optionally with a given set of data source IDs. If you don't supply a specific data source ID, the dataset will be bound to the first matching data source in the gateway. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.BindToGateway"]["post"].summary`)
Important: add the API caller principal as a data source user on the gateway. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.BindToGateway"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.BindToGateway"]["post"].description`)
Limitations: only supports the on-premises data gateway. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.BindToGateway"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/bind-to-gateway

Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/Default.BindToGateway`.
Request body: `gatewayObjectId`, required (the gateway ID; when using a gateway cluster, refers to the primary/first gateway in the cluster), and `datasourceObjectIds`, optional (the unique identifiers for the data sources in the gateway).
Response: `200 OK` with no body.
