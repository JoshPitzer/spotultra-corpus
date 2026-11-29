---
plane: Fabric
spotultra_id: "431"
operation_id: ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/get
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 431 — ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint

## 1. Checking whether a new endpoint finished provisioning

Right after creating a managed private endpoint, an admin wants to know whether it has finished provisioning. They fetch the endpoint by its ID and check the `provisioningState` field to see whether it has reached "Succeeded" or is still "Provisioning".

## 2. Confirming a private connection was approved

A data source owner was asked to approve a private endpoint request. The workspace admin fetches the endpoint's details to check the `connectionState` status and confirm whether the request was approved, rejected, or is still pending.

## 3. Troubleshooting a connectivity problem

A workspace can't reach a data source it should be able to reach privately. An engineer retrieves the specific managed private endpoint's details to confirm it points at the correct target resource and to see whether its provisioning or connection state explains the failure.
