---
plane: Fabric
spotultra_id: "746"
operation_id: Connections_GetConnection
capability: connections/admin-connections/get
method: GET
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 746 — Connections_GetConnection

## Use this when

- I'm a Fabric administrator and need the details of a connection that I have no role on.
- I found a connection in the tenant-wide list and want its full configuration before deciding to keep or delete it.
- I want to check when a specific connection was last bound or last used its credentials.
- I need to confirm a connection's gateway, privacy level and credential type during a security review.
