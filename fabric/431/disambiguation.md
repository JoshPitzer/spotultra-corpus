---
plane: Fabric
spotultra_id: "431"
operation_id: ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/get
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints/{managedPrivateEndpointId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 431 — ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint

## Commonly confused with

### Fabric 428 — ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints

This operation retrieves a single item or resource by id (GET); the sibling (list) returns every managed private endpoint in the workspace.

Choose Fabric 428 when: you don't have a specific endpoint ID yet and want to see all managed private endpoints in the workspace.
Choose this operation when: you already have one endpoint's ID and want that endpoint's own details.

### Fabric 429 — ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint

This operation retrieves a single item or resource by id (GET); the sibling (create) provisions a brand-new managed private endpoint (POST).

Choose Fabric 429 when: no managed private endpoint exists yet for the target and one needs to be created.
Choose this operation when: the endpoint already exists and you just need to see its current state.

### Fabric 430 — ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint

This operation retrieves a single item or resource by id (GET); the sibling (delete) permanently removes an existing managed private endpoint by its ID (DELETE).

Choose Fabric 430 when: you want to permanently remove a managed private endpoint.
Choose this operation when: you only want to inspect a managed private endpoint's details, not remove it.
