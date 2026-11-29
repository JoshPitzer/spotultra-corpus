---
plane: Fabric
spotultra_id: "429"
operation_id: ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/create
method: POST
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 429 — ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint

## Commonly confused with

### Fabric 428 — ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints

This operation creates a new item (POST); the sibling (list) lists all items of this type without changing anything.

Choose Fabric 428 when: you want to see the managed private endpoints that already exist in a workspace.
Choose this operation when: you want to provision a brand-new managed private endpoint in a workspace.

### Fabric 430 — ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint

This operation creates a new item (POST); the sibling (delete) permanently removes an existing managed private endpoint by its ID (DELETE).

Choose Fabric 430 when: you want to remove a managed private endpoint that is no longer needed.
Choose this operation when: you want to add a new managed private endpoint that doesn't exist yet.

### Fabric 431 — ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint

This operation creates a new item (POST); the sibling (get) retrieves the current details of one existing managed private endpoint by its ID (GET), without changing anything.

Choose Fabric 431 when: you already have a managed private endpoint's ID and want to check its current status or details.
Choose this operation when: no managed private endpoint exists yet for the target and you need to create one.
