---
plane: Fabric
spotultra_id: "745"
operation_id: Connections_ListConnections
capability: connections/admin-connections/list
method: GET
path: /v1/admin/connections
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 745 — Connections_ListConnections

## Commonly confused with

### Fabric 15 — Connections_ListConnections

The non-admin list returns only the connections the caller has permission for and needs a Connection scope; this admin version returns every connection in the tenant and needs a Fabric administrator or service principal with a Tenant scope.

Choose Fabric 15 when: you only need the connections you yourself can use or manage.

### Fabric 746 — Connections_GetConnection

The admin get returns one connection by ID instead of the whole tenant list.

Choose Fabric 746 when: you already know the connection ID and want just that connection's details.

### Fabric 68 — Gateways_ListGateways

Gateways_ListGateways lists gateways, the infrastructure that connections run through, not the connections themselves.

Choose Fabric 68 when: you need the gateways rather than the connection objects.
