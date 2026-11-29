---
plane: Fabric
spotultra_id: "15"
operation_id: Connections_ListConnections
capability: connections/connections/list
method: GET
path: /v1/connections
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 15 — Connections_ListConnections

## Commonly confused with

### Fabric 16 — Connections_CreateConnection

This sibling creates a brand-new connection rather than listing the ones that already exist.

Choose Fabric 16 when: no suitable connection exists yet and a new one needs to be created with a display name, connectivity type, connection details, and credentials.
Choose this operation when: the goal is to see what connections already exist and are accessible, not to create one.

### Fabric 18 — Connections_DeleteConnection

This sibling removes one specific connection, identified by its ID, rather than enumerating all connections.

Choose Fabric 18 when: a specific, already-identified connection needs to be permanently removed.
Choose this operation when: the goal is to browse or search the set of connections, not delete any of them.

### Fabric 19 — Connections_GetConnection

This sibling retrieves the full detail of one specific connection by its ID, rather than a list of many.

Choose Fabric 19 when: the connection's ID is already known and its complete detail (such as its current credential type or connection recency) is needed.
Choose this operation when: the connection's ID isn't known yet, or the goal is to see multiple connections at once.

### Fabric 20 — Connections_UpdateConnection

This sibling modifies the properties of one existing connection, identified by its ID, rather than reading the set of connections.

Choose Fabric 20 when: an existing, already-identified connection's display name, credentials, or privacy level needs to change.
Choose this operation when: the goal is only to view which connections exist, not change any of them.

### Fabric 26 — Connections_TestConnection

This sibling checks whether one specific, already-identified connection's credentials and configuration currently work, rather than listing connections.

Choose Fabric 26 when: a specific connection's health or credential validity needs to be verified.
Choose this operation when: the goal is to enumerate accessible connections, not verify one connection's status.
