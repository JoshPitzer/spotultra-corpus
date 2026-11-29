---
plane: Fabric
spotultra_id: "430"
operation_id: ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 430 — ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint

## Use this when

- A private connection from a workspace to a data source is no longer needed and you want to remove it.
- You're decommissioning a data source and need to clean up the private endpoint that pointed at it.
- A managed private endpoint was created with the wrong target or configuration and needs to be removed so a corrected one can be created.
- You're cleaning up unused network connections in a workspace as part of routine maintenance.
- Access to a private resource is being revoked and the endpoint that granted the workspace that private path must be taken down.
