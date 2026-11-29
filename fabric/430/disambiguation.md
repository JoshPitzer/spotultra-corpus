---
plane: Fabric
spotultra_id: "430"
operation_id: ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 430 — ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint

## Commonly confused with

### Fabric 428 — ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints

This operation deletes an item by id (DELETE); the sibling (list) lists all items of this type without changing anything.

Choose Fabric 428 when: you want to see which managed private endpoints exist in a workspace before deciding what to remove.
Choose this operation when: you already know which managed private endpoint to remove and want it gone.

### Fabric 429 — ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint

This operation deletes an item by id (DELETE); the sibling (create) provisions a brand-new managed private endpoint (POST).

Choose Fabric 429 when: you need a new private connection from a workspace to a data source.
Choose this operation when: an existing managed private endpoint is no longer needed and should be removed.

### Fabric 431 — ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint

This operation deletes an item by id (DELETE); the sibling (get) retrieves the current details of an existing managed private endpoint by its ID (GET), without changing anything.

Choose Fabric 431 when: you want to check a managed private endpoint's current status or configuration.
Choose this operation when: you want to permanently remove a managed private endpoint, not just inspect it.
