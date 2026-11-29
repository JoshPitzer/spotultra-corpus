---
plane: Fabric
spotultra_id: "19"
operation_id: Connections_GetConnection
capability: connections/connections/get
method: GET
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 19 — Connections_GetConnection

## 1. Confirming a connection's configuration before reusing it

A builder has a connection ID from a previous project and wants to confirm exactly what data source it points to, what credential type it uses, and its privacy level before binding a new semantic model to it.

## 2. Checking when a connection was last used

Someone reviewing tenant hygiene wants to know when a specific connection was created and when its credentials were last used, to decide whether it's still active or a candidate for cleanup.

## 3. Verifying a connection's details before changing it

Before updating or deleting a connection, an administrator retrieves its current detail by ID to confirm they have the right connection and to see its existing settings before making the change.
