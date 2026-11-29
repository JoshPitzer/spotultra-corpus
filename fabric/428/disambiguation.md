---
plane: Fabric
spotultra_id: "428"
operation_id: ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints
capability: fabric-networking/managed-private-endpoints/list
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 428 — ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints

## Commonly confused with

### Fabric 429 — ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint

Sibling 429 adds a brand-new managed private endpoint to a workspace, and requires the *admin* workspace role rather than the viewer-or-higher role this operation needs.

Choose Fabric 429 when: the goal is to create a new private connection from a workspace to a data source.
Choose this operation when: the goal is to see the private endpoints a workspace already has.

### Fabric 430 — ManagedPrivateEndpoints_DeleteWorkspaceManagedPrivateEndpoint

Sibling 430 permanently removes one managed private endpoint from a workspace rather than listing them.

Choose Fabric 430 when: the goal is to remove a private endpoint that a workspace no longer needs.
Choose this operation when: the goal is to see all of a workspace's private endpoints before deciding whether one should be removed.

### Fabric 431 — ManagedPrivateEndpoints_GetWorkspaceManagedPrivateEndpoint

Sibling 431 retrieves the details of one specific managed private endpoint by its ID, not the full list.

Choose Fabric 431 when: the ID of a specific managed private endpoint is already known and only its details are needed.
Choose this operation when: the full set of managed private endpoints on a workspace needs to be seen, for example because the specific endpoint's ID isn't known yet.
