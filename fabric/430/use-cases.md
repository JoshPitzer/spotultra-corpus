---
plane: Fabric
spotultra_id: "430"
operation_id: ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 430 — ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint

## 1. Decommissioning a retired data source

A team retires an on-premises database that a Fabric workspace used to reach privately. An admin deletes the managed private endpoint that pointed at it so the workspace no longer carries a stale, unused private connection.

## 2. Correcting a misconfigured endpoint

An admin created a managed private endpoint with the wrong target resource ID. Rather than leaving it in place, they delete the incorrect endpoint so a new one can be created with the right target.

## 3. Revoking a workspace's private access

A security review determines that a workspace should no longer have private network access to a particular resource. An admin deletes the managed private endpoint that granted that access, cutting off the private path immediately.
