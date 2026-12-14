---
plane: PowerBI
spotultra_id: "97"
operation_id: Datasets_GetGatewayDatasources
capability: semantic-models/dataset-gateways/get-bound-gateway-datasources
method: GET
path: /v1.0/myorg/datasets/{datasetId}/Default.GetBoundGatewayDatasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 97 — Datasets_GetGatewayDatasources

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-gateways.json` — the operation located by `"x-spotultra-spotultra-id": "97"` on the PowerBI plane. The spec record's own `deprecated` flag is `false`, but both the spec's description and the Microsoft documentation state the call itself is deprecated (see below) — this discrepancy is stated here rather than silently resolved either way.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-gateways.json` (spec record)

Returns a list of gateway data sources for the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.GetBoundGatewayDatasources"]["get"].summary`)
Important: this API call is deprecated, use Get Datasources instead. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.GetBoundGatewayDatasources"]["get"].description`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.GetBoundGatewayDatasources"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-gateway-datasources

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/Default.GetBoundGatewayDatasources`.
Response `GatewayDatasources` (OData wrapper) contains `@odata.context` and `value` (array of `GatewayDatasource`).
`GatewayDatasource` fields: `id` (the unique ID for the data source), `gatewayId` (the associated gateway ID), `datasourceName`, `datasourceType`, `connectionDetails` (connection details in JSON format, as a string), `credentialType` (enum: Basic, Windows, Anonymous, OAuth2, Key, SAS, KeyPair), `credentialDetails` (a `GatewayDatasourceCredentialDetails` with `useEndUserOAuth2Credentials`).
Sample response shows `value` entries (`GatewayDatasource` objects) with `id` and `gatewayId` (uuid strings, always present), `datasourceType` (string), and `connectionDetails` as a string holding JSON rather than a nested object.

## Deprecation

Microsoft's REST reference page for this operation, read on 2026-11-14 and again on 2026-12-06 (page updated 2026-09-15), marks it as deprecated, states no retirement date, and names Get Datasources (power-bi/101) as the operation to use instead.

- https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-gateway-datasources

## Response schema correction

The source record `definitions.GatewayDatasource.required` contains `id` and `gatewayId`. `credentialType` is optional, matching independently observed successful bound-source responses.
