---
plane: Fabric
spotultra_id: "16"
operation_id: Connections_CreateConnection
capability: connections/connections/create
method: POST
path: /v1/connections
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 16 — Connections_CreateConnection

## Commonly confused with

### Fabric 15 — Connections_ListConnections

This sibling reads the set of connections the caller already has permission for, rather than creating a new one.

Choose Fabric 15 when: the goal is to see what connections already exist before deciding whether a new one is needed.
Choose this operation when: no suitable connection exists yet and a new one must be created.

### Fabric 18 — Connections_DeleteConnection

This sibling permanently removes an existing connection by ID, the opposite of creating one.

Choose Fabric 18 when: an existing connection is no longer needed and should be removed.
Choose this operation when: a connection needs to be added, not removed.

### Fabric 19 — Connections_GetConnection

This sibling retrieves the full detail of one already-existing connection by its ID, rather than creating a new one.

Choose Fabric 19 when: the connection already exists and its current configuration needs to be inspected.
Choose this operation when: the connection doesn't exist yet and must be created first.

### Fabric 20 — Connections_UpdateConnection

This sibling changes properties of an existing connection, identified by its ID, rather than creating a new one.

Choose Fabric 20 when: an existing connection's display name, credentials, or privacy level needs to change.
Choose this operation when: there is no existing connection yet to update — one has to be created first.

### Fabric 26 — Connections_TestConnection

This sibling checks whether an existing, already-identified connection's credentials and configuration work, rather than creating a connection.

Choose Fabric 26 when: an existing connection's health or credential validity needs to be verified.
Choose this operation when: the connection doesn't exist yet and must be created before it can be tested.
