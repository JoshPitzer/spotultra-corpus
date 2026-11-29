---
plane: Fabric
spotultra_id: "18"
operation_id: Connections_DeleteConnection
capability: connections/connections/delete
method: DELETE
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 18 — Connections_DeleteConnection

## 1. Cleaning up after decommissioning a data source

A database that a connection pointed to has been retired, and the connection itself now has no purpose. The connection's owner deletes it by ID so the stale credentials aren't left sitting in the tenant.

## 2. Removing a connection created by mistake

Someone created a connection with an incorrect display name or the wrong credential type and decides it's simpler to delete it and start over than to fix it in place. They delete the connection by its ID.

## 3. Retiring connections tied to a decommissioned gateway

An administrator is taking an on-premises gateway out of service and needs to remove the connections that were registered under it, using their gateway-admin permission to delete each one.
