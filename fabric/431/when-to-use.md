---
plane: Fabric
spotultra_id: "431"
operation_id: ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/get
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 431 — ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint

## Use this when

- You already know a managed private endpoint's ID and want to check whether it's provisioned successfully yet.
- You want to see whether the connection request for a private endpoint has been approved, rejected, or is still pending.
- You need to confirm which resource a specific private endpoint is connected to before troubleshooting connectivity.
- You want to check whether a private endpoint's provisioning is still in progress, has failed, or is being updated or deleted.
- You need the current details of one particular private endpoint without pulling the full list for the workspace.
