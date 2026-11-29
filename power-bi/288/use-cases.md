---
plane: PowerBI
spotultra_id: "288"
operation_id: Gateways_GetGatewayClusterDatasources
capability: gateways/gateway-datasources/list-cluster-datasources
method: GET
path: /v2.0/myorg/me/gatewayClusterDatasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 288 — Gateways_GetGatewayClusterDatasources

## 1. Resolving the cluster ID for a cloud connection

An author holds the plain connection GUID returned by the Fabric connections read and needs the gateway cluster ID that the connection's credential binding requires. Listing this collection and matching the item whose `id` equals that connection GUID yields `clusterId`.

## 2. Confirming a new cloud connection has surfaced

A connection was just created and does not yet appear where it is expected. Listing this collection shows whether the signed-in user can see it as a gateway-cluster data source at all, which separates a lookup problem from a connection-lifecycle problem.

## 3. Reviewing the signed-in user's gateway-cluster data sources

An analyst wants to see which gateway-cluster data sources are available under their own identity, with the recorded data source name and gateway type for each.
