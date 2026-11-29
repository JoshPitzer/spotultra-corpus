---
plane: Fabric
spotultra_id: "19"
operation_id: Connections_GetConnection
capability: connections/connections/get
method: GET
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 19 — Connections_GetConnection

## Commonly confused with

### Fabric 15 — Connections_ListConnections

This sibling returns every connection the caller has permission for, rather than one specific connection.

Choose Fabric 15 when: the connection's ID isn't known yet, or multiple connections need to be reviewed at once.
Choose this operation when: the connection's ID is already known and only its detail is needed.

### Fabric 16 — Connections_CreateConnection

This sibling creates a brand-new connection rather than reading an existing one.

Choose Fabric 16 when: no connection with the needed configuration exists yet.
Choose this operation when: the connection already exists and its detail needs to be read.

### Fabric 18 — Connections_DeleteConnection

This sibling permanently removes the identified connection rather than reading it.

Choose Fabric 18 when: the connection should be permanently removed.
Choose this operation when: the goal is only to inspect the connection's current configuration.

### Fabric 20 — Connections_UpdateConnection

This sibling changes the identified connection's properties rather than only reading them.

Choose Fabric 20 when: the connection's display name, credentials, or privacy level needs to change.
Choose this operation when: the goal is only to view the connection's current settings, not modify them.

### Fabric 26 — Connections_TestConnection

This sibling actively checks whether the identified connection's credentials and configuration currently work, rather than returning its stored configuration.

Choose Fabric 26 when: the goal is to verify the connection can actually reach its data source right now.
Choose this operation when: the goal is to read the connection's stored configuration, not verify live connectivity.
