---
plane: Fabric
spotultra_id: "429"
operation_id: ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/create
method: POST
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 429 — ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint

## 1. Connecting a workspace to a locked-down SQL server

A workspace admin needs a Fabric workspace to pull data from an Azure SQL server that only accepts connections through Azure Private Link. They create a managed private endpoint pointing at the SQL server's resource ID so the workspace can reach it privately, with a request message the SQL server's owner can use to approve the connection.

## 2. Restricting a workspace to private-only network paths

A network administrator requires that a new Fabric workspace never send traffic to a sensitive data source over the public internet. They create a managed private endpoint for that data source, including the fully qualified domain names the workspace should reach privately, so the workspace's connections are routed through the private network path.

## 3. Preparing a data source for a new workspace connection

Before a workspace can start querying a newly provisioned data store, an admin creates a managed private endpoint targeting that store's private-link resource and sub-resource type. This registers the connection request so it can be approved and provisioned before any data access is attempted.
