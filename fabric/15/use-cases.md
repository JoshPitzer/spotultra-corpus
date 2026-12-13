---
plane: Fabric
spotultra_id: "15"
operation_id: Connections_ListConnections
capability: connections/connections/list
method: GET
path: /v1/connections
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 15 — Connections_ListConnections

## 1. Picking a connection to bind to a new semantic model

A builder is setting up a new semantic model and needs to know which connections are already available to reuse, rather than creating a new one. Listing connections shows the display names, connectivity types, and data source paths of everything they have permission for, so they can pick the right one by name.

## 2. Auditing which connections you can currently reach

Someone wants a quick inventory of the connections they personally have access to, across cloud, on-premises gateway, and virtual network gateway connectivity types, to understand what data sources are already wired up under their account. For cloud connections the list also shows whether each one may be used through a data gateway and, for shareable cloud connections, by notebooks and other items that run user-controlled code.

## 3. Finding a connection's ID before managing it

A caller knows a connection by its display name but needs its ID to get, update, delete, or test it through another operation. Listing connections and matching on `displayName` is the way to resolve the name to the `id` required by those id-scoped calls.
