---
plane: Fabric
spotultra_id: "667"
operation_id: Items_GetConnectionString
capability: warehouse/warehouse/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 667 — Items_GetConnectionString

## Use this when

- You need the SQL connection string to point a client tool, driver, or application at a specific warehouse.
- You're setting up a BI tool or reporting client that needs to connect directly to a warehouse over SQL.
- You're connecting to a warehouse from a different tenant than your own and need a connection string resolved for that guest scenario.
- You need a connection string that routes over a private link rather than the public endpoint.
- You want to confirm what endpoint a given warehouse exposes for SQL connectivity.
