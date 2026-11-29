---
plane: PowerBI
spotultra_id: "97"
operation_id: Datasets_GetGatewayDatasources
capability: semantic-models/dataset-gateways/get-bound-gateway-datasources
method: GET
path: /v1.0/myorg/datasets/{datasetId}/Default.GetBoundGatewayDatasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 97 — Datasets_GetGatewayDatasources

## 1. Checking which gateway a bound data source uses

A dataset owner wants to confirm which gateway a personal dataset's on-premises data source is currently bound through. This operation returns the `gatewayId` for each bound data source.

## 2. Reviewing the credential type of a bound data source

Before troubleshooting a refresh failure, an owner checks the `credentialType` (such as Windows or OAuth2) configured on a personal dataset's bound gateway data source using this operation.

## 3. Reading connection details for an existing integration

An existing script that predates the Get Datasources operation still calls this endpoint to retrieve the raw JSON `connectionDetails` string for a personal dataset's bound gateway data source.
