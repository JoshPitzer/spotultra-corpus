---
plane: Fabric
spotultra_id: "746"
operation_id: Connections_GetConnection
capability: connections/admin-connections/get
method: GET
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 746 — Connections_GetConnection

## Commonly confused with

### Fabric 19 — Connections_GetConnection

The non-admin get requires a role on the connection or admin rights on its gateway and uses Connection scopes; this admin version works for any connection in the tenant with Tenant scopes.

Choose Fabric 19 when: you have your own role on the connection and are not acting as a tenant administrator.

### Fabric 745 — Connections_ListConnections

The admin list returns every connection in the tenant page by page rather than one known connection.

Choose Fabric 745 when: you don't yet know the connection ID or need many connections at once.

### Fabric 747 — Connections_ListConnectionRoleAssignments

This lists who holds roles on a connection instead of the connection's own configuration.

Choose Fabric 747 when: the question is who can use or own the connection.
