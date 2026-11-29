---
plane: PowerBI
spotultra_id: "288"
operation_id: Gateways_GetGatewayClusterDatasources
capability: gateways/gateway-datasources/list-cluster-datasources
method: GET
path: /v2.0/myorg/me/gatewayClusterDatasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 288 — Gateways_GetGatewayClusterDatasources

## Commonly confused with

### PowerBI 123 — Gateways_GetDatasources

This sibling is the v1 gateway-scoped datasource list, `/v1.0/myorg/gateways/{gatewayId}/datasources`. It requires a gateway ID the caller must already hold and gateway admin permissions, and it excludes virtual network gateways.

Choose PowerBI 123 when: the gateway ID is already known and the caller is a gateway admin.
Choose this operation when: only a connection identity is held and the gateway cluster ID is the unknown.

### PowerBI 126 — Gateways_GetDatasource

This sibling reads one v1 datasource and consumes both the gateway ID and the datasource ID, so it cannot be reached from a connection GUID alone.

Choose PowerBI 126 when: both identifiers are already known.
Choose this operation when: neither is known and the connection GUID is the starting point.

### Fabric 15 — Connections_ListConnections

This Fabric-plane sibling produces the plain connection GUID and the connection's `gatewayId`. It is the producer of the match key this operation is filtered on, not a substitute for it. Its `gatewayId` is a distinct identifier from this operation's `clusterId`; no Microsoft source states that they are equal.

Choose Fabric 15 when: the goal is to find or confirm the connection itself.
Choose this operation when: the connection is known and the gateway cluster ID is needed.
