---
plane: Fabric
spotultra_id: "20"
operation_id: Connections_UpdateConnection
capability: connections/connections/update
method: PATCH
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 20 — Connections_UpdateConnection

## Commonly confused with

### Fabric 15 — Connections_ListConnections

This sibling reads the set of connections the caller has permission for, rather than changing one.

Choose Fabric 15 when: the connection's ID isn't known yet and needs to be found first.
Choose this operation when: the connection's ID is known and its properties need to change.

### Fabric 16 — Connections_CreateConnection

This sibling creates a brand-new connection rather than modifying an existing one.

Choose Fabric 16 when: no connection exists yet for the data source in question.
Choose this operation when: the connection already exists and needs its settings changed.

### Fabric 18 — Connections_DeleteConnection

This sibling permanently removes the connection rather than modifying it.

Choose Fabric 18 when: the connection should be removed entirely, not changed.
Choose this operation when: the connection should be kept but some of its properties need to change.

### Fabric 19 — Connections_GetConnection

This sibling only reads the connection's current detail; it makes no change.

Choose Fabric 19 when: the goal is only to view the connection's current settings.
Choose this operation when: the connection's display name, credentials, or privacy level actually needs to change.

### Fabric 26 — Connections_TestConnection

This sibling checks whether the connection's current credentials and configuration work, without changing anything.

Choose Fabric 26 when: the goal is to verify connectivity, not to change the connection's stored settings.
Choose this operation when: the connection's credentials or other properties need to be changed, for example after they've stopped working.
