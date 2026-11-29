---
plane: Fabric
spotultra_id: "745"
operation_id: Connections_ListConnections
capability: connections/admin-connections/list
method: GET
path: /v1/admin/connections
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 745 — Connections_ListConnections

## Use this when

- I'm a Fabric administrator and need an inventory of every connection in the tenant, including ones I have no role on.
- I want to find connections that have not been bound or used for a long time so I can review them for cleanup.
- I need to see which connections use a particular gateway or connectivity type across the whole tenant.
- I'm running a governance job under a service principal that must audit connection privacy levels and credential types tenant-wide.
- I need the ID of a connection owned by someone else before I can inspect or fix its role assignments as an admin.
