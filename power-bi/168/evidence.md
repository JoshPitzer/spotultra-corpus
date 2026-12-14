---
plane: PowerBI
spotultra_id: "168"
operation_id: Datasets_GetGatewayDatasourcesInGroup
capability: semantic-models/dataset-gateways/get-bound-gateway-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-gateways.json` — the operation located by `"x-spotultra-spotultra-id": "168"` on the PowerBI plane. The spec record's own `deprecated` flag is `false`, but both the spec's description and the Microsoft documentation state the call itself is deprecated (see below) — this discrepancy is stated here rather than silently resolved either way.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-gateways.json` (spec record)

Returns a list of gateway data sources for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources"]["get"].summary`)
Important: this API call is deprecated, use Get Datasources In Group instead. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources"]["get"].description`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-gateway-datasources-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources`, with URI parameters `groupId` (the workspace ID) and `datasetId`.
Response `GatewayDatasources` (OData wrapper) contains `@odata.context` and `value` (array of `GatewayDatasource`).
`GatewayDatasource` fields: `id`, `gatewayId`, `datasourceName`, `datasourceType`, `connectionDetails` (JSON string), `credentialType` (enum: Basic, Windows, Anonymous, OAuth2, Key, SAS, KeyPair), `credentialDetails` (`useEndUserOAuth2Credentials`).
Sample response is a `value` array of `GatewayDatasource` objects carrying `id` and `gatewayId` (strings, uuid, always present), `datasourceType` (string), and `connectionDetails` as a JSON string.
No permissions/service-principal note appears on this page (unlike the sibling group-scoped read calls in this family, this page's Permissions section is absent from the fetched content).

## Deprecation

Microsoft's REST reference page for this operation, read on 2026-11-14 and again on 2026-12-06 (page updated 2026-05-20), marks it as deprecated, states no retirement date, and names Get Datasources In Group (power-bi/174) as the operation to use instead.

- https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-gateway-datasources-in-group

## Response schema correction

The source record `definitions.GatewayDatasource.required` contains `id` and `gatewayId`. `credentialType` is optional, matching independently observed successful bound-source responses.
