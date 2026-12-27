---
plane: Fabric
spotultra_id: "26"
operation_id: Connections_TestConnection
capability: connections/connections/test
method: POST
path: /v1/connections/{connectionId}/testConnection
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 26 — Connections_TestConnection

## Commonly confused with

### Fabric 15 — Connections_ListConnections

This sibling reads the set of connections the caller has permission for; it does not check whether any of them can currently connect.

Choose Fabric 15 when: the goal is to browse or find a connection's ID, not check its live reachability.
Choose this operation when: a specific connection's ID is known and its live connectivity needs to be verified.

### Fabric 16 — Connections_CreateConnection

This sibling creates a brand-new connection rather than testing an existing one.

Choose Fabric 16 when: the connection doesn't exist yet.
Choose this operation when: the connection already exists and its current health needs to be checked.

### Fabric 18 — Connections_DeleteConnection

This sibling permanently removes a connection rather than checking its status.

Choose Fabric 18 when: the connection should be removed, regardless of its current health.
Choose this operation when: the goal is only to verify whether the connection currently works.

### Fabric 19 — Connections_GetConnection

This sibling returns the connection's stored configuration without exercising it against the live data source.

Choose Fabric 19 when: the goal is to read the connection's saved settings, such as its credential type or privacy level.
Choose this operation when: the goal is to confirm the connection can actually reach its data source right now.

### Fabric 20 — Connections_UpdateConnection

This sibling changes the connection's stored properties, such as its credentials, rather than checking whether the current ones work.

Choose Fabric 20 when: the connection's credentials or other settings need to change.
Choose this operation when: the goal is only to verify whether the connection's current settings work, without changing them.
