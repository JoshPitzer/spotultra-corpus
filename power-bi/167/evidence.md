---
plane: PowerBI
spotultra_id: "167"
operation_id: Datasets_DiscoverGatewaysInGroup
capability: semantic-models/dataset-gateways/discover-gateways
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 167 — Datasets_DiscoverGatewaysInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-gateways.json` — the operation located by `"x-spotultra-spotultra-id": "167"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-gateways.json` (spec record)

Returns a list of gateways that the specified dataset from the specified workspace can be bound to. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways"]["get"].summary`)
This API call is only relevant to datasets that have at least one on-premises connection. For datasets with cloud-only connections, this API call returns an empty list. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways"]["get"].description`)
Required Scope: Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/discover-gateways-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.DiscoverGateways`, with URI parameters `groupId` (the workspace ID) and `datasetId`.
Response `Gateways` (OData wrapper) contains `@odata.context` and `value` (array of `Gateway`).
`Gateway` fields: `id`, `name`, `type`, `gatewayAnnotation`, `publicKey`, `gatewayStatus`.
Sample response is a `value` array of `Gateway` objects carrying `id` (string, uuid, always present), `name` and `type` (strings), and a `publicKey` object with `exponent` and `modulus` strings.
