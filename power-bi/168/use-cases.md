---
plane: PowerBI
spotultra_id: "168"
operation_id: Datasets_GetGatewayDatasourcesInGroup
capability: semantic-models/dataset-gateways/get-bound-gateway-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.GetBoundGatewayDatasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 168 — Datasets_GetGatewayDatasourcesInGroup

## 1. Checking which gateway a workspace dataset's bound data source uses

A workspace admin wants to confirm which gateway a team dataset's on-premises data source is currently bound through. This operation returns the `gatewayId` for each bound data source in that workspace.

## 2. Reviewing the credential type of a bound data source in a workspace

Before troubleshooting a refresh failure on a workspace dataset, an admin checks the `credentialType` (such as Windows or OAuth2) configured on its bound gateway data source using this operation.

## 3. Reading connection details for an existing integration

An existing script that predates the Get Datasources In Group operation still calls this endpoint to retrieve the raw JSON `connectionDetails` string for a workspace dataset's bound gateway data source.
