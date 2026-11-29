---
plane: Fabric
spotultra_id: "632"
operation_id: Items_GetConnectionString
capability: sql/sql-endpoint/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 632 — Items_GetConnectionString

## Use this when

- You need the connection string to point a SQL client, BI tool, or reporting tool at a specific SQL endpoint.
- You're configuring a downstream application to query a Fabric lakehouse or warehouse through its SQL endpoint.
- The person connecting is in a different tenant than the SQL endpoint and needs the connection string resolved for their guest tenant.
- You need a connection string specific to a private-link connection rather than the standard public endpoint.
- You're automating the setup of a new client integration and need to fetch the connection string for a known SQL endpoint ID.
