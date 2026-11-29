---
plane: Fabric
spotultra_id: "667"
operation_id: Items_GetConnectionString
capability: warehouse/warehouse/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 667 — Items_GetConnectionString

## 1. Connecting a BI tool to a warehouse

An analyst wants to connect their preferred SQL client or a third-party BI tool directly to a Fabric warehouse's data. They need the SQL connection string for that specific warehouse to configure the connection. This operation returns exactly that string.

## 2. Connecting across tenants as a guest

A user is a guest in a tenant they don't belong to and needs to connect to a warehouse hosted there. They supply the `guestTenantId` parameter along with the workspace and warehouse IDs so the connection string is resolved correctly for their cross-tenant scenario.

## 3. Connecting over a private network path

A security-conscious team wants their SQL client to reach the warehouse only over a private link rather than the public internet endpoint. They call this operation with `privateLinkType` set to `Workspace` to obtain a connection string that routes over the workspace's private link.
