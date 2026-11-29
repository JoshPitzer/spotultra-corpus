---
plane: Fabric
spotultra_id: "632"
operation_id: Items_GetConnectionString
capability: sql/sql-endpoint/get-connection-string
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/connectionString
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 632 — Items_GetConnectionString

## 1. Connecting a BI tool to a Fabric lakehouse via its SQL endpoint

A report author wants to point their reporting tool directly at the data in a Fabric lakehouse using standard SQL. This operation returns the connection string needed to configure that connection.

## 2. Configuring a guest-tenant user's connection to a SQL endpoint

An external collaborator, whose Microsoft Entra tenant differs from the tenant that owns the workspace, needs a working connection string to query a shared SQL endpoint. Passing their `guestTenantId` returns a connection string resolved for their tenant.

## 3. Setting up a private-link connection for a compliance-restricted environment

A security-conscious team needs their SQL client to connect to a SQL endpoint over a workspace private link rather than the public endpoint. Requesting the connection string with `privateLinkType=Workspace` returns the appropriate private-link connection string.
