---
plane: Fabric
spotultra_id: "18"
operation_id: Connections_DeleteConnection
capability: connections/connections/delete
method: DELETE
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 18 — Connections_DeleteConnection

## Use this when

- A connection is no longer needed and you want to permanently remove it and its stored credentials.
- You're decommissioning a data source and cleaning up the connection object that pointed to it.
- You created a connection by mistake, with the wrong details, and want to remove it rather than update it.
- You're retiring an on-premises gateway or virtual network gateway and want to clean up the connections that were registered under it.
- You're auditing old, unused connections and removing the ones nobody relies on anymore.
- You own a connection (or administer the gateway it uses) and need to revoke access to it by deleting it outright.
