---
plane: PowerBI
spotultra_id: "96"
operation_id: Datasets_DiscoverGateways
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 96 — Datasets_DiscoverGateways

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-gateways.json` — the operation located by `"x-spotultra-spotultra-id": "96"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-gateways.json` (spec record)

Returns a list of gateways that the specified dataset from **My workspace** can be bound to. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.DiscoverGateways"]["get"].summary`)
This API call is only relevant to datasets that have at least one on-premises connection. For datasets with cloud-only connections, this API call returns an empty list. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.DiscoverGateways"]["get"].description`)
Required Scope: Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.DiscoverGateways"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/discover-gateways

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/Default.DiscoverGateways`.
Response `Gateways` (OData wrapper) contains `@odata.context` and `value` (array of `Gateway`).
`Gateway` fields: `id`, `name`, `type`, `gatewayAnnotation` (metadata in JSON format), `publicKey` (a `GatewayPublicKey` with `exponent` and `modulus`), `gatewayStatus` (the gateway connectivity status).
Sample response shows `value` entries (`Gateway` objects) with `id` (uuid string, always present), `name` and `type` (strings), and `publicKey` (`exponent` and `modulus` strings).
