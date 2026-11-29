---
plane: Fabric
spotultra_id: "15"
operation_id: Connections_ListConnections
capability: connections/connections/list
method: GET
path: /v1/connections
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 15 — Connections_ListConnections

## Use this when

- You want to see every connection you currently have permission to use, before picking one to bind to a semantic model, dataflow, or gateway.
- You need to check whether a connection with a particular display name or data source path already exists so you don't create a duplicate.
- You're auditing your own accessible connections to see which ones use cloud, on-premises gateway, or virtual network gateway connectivity.
- You want to review the credential type, single sign-on setting, or privacy level configured on each connection you can access.
- You need a connection's ID to pass into another operation (such as getting, updating, deleting, or testing a specific connection) but only know it by name.
- You're paging through a large set of connections and need the continuation token to retrieve the next batch of results.
