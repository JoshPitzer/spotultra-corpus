---
plane: Fabric
spotultra_id: "18"
operation_id: Connections_DeleteConnection
capability: connections/connections/delete
method: DELETE
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 18 — Connections_DeleteConnection

## Commonly confused with

### Fabric 15 — Connections_ListConnections

This sibling reads the set of connections the caller has permission for, rather than removing any of them.

Choose Fabric 15 when: the goal is to browse or search connections, for example to find the ID of the one you want to delete.
Choose this operation when: the connection's ID is already known and it should be permanently removed.

### Fabric 16 — Connections_CreateConnection

This sibling creates a brand-new connection, the opposite of deleting one.

Choose Fabric 16 when: a new connection needs to be added.
Choose this operation when: an existing connection needs to be removed.

### Fabric 19 — Connections_GetConnection

This sibling retrieves a specific connection's detail without removing it.

Choose Fabric 19 when: the connection's current configuration needs to be reviewed before deciding what to do with it.
Choose this operation when: the decision to remove the connection has already been made.

### Fabric 20 — Connections_UpdateConnection

This sibling changes properties of an existing connection while keeping it in place, rather than removing it.

Choose Fabric 20 when: the connection should be kept but its display name, credentials, or privacy level needs to change.
Choose this operation when: the connection should be removed entirely, not modified.

### Fabric 26 — Connections_TestConnection

This sibling checks whether an existing connection's credentials and configuration currently work, without removing it.

Choose Fabric 26 when: the goal is to verify a connection is healthy, not to remove it.
Choose this operation when: the connection should be permanently deleted, regardless of its current health.
