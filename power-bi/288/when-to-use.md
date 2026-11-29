---
plane: PowerBI
spotultra_id: "288"
operation_id: Gateways_GetGatewayClusterDatasources
capability: gateways/gateway-datasources/list-cluster-datasources
method: GET
path: /v2.0/myorg/me/gatewayClusterDatasources
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 288 — Gateways_GetGatewayClusterDatasources

## Use this when

- You hold a Fabric connection ID and need the gateway cluster ID that a cloud connection binding requires.
- You need to list the gateway-cluster data sources the signed-in user can see.
- You need to confirm that a cloud connection has surfaced as a gateway-cluster data source for that user.
- You need the data source name or gateway type recorded against a gateway-cluster data source.
