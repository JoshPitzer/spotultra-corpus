---
plane: Fabric
spotultra_id: "429"
operation_id: ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint
capability: fabric-networking/managed-private-endpoints/create
method: POST
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 429 — ManagedPrivateEndpoints_CreateWorkspaceManagedPrivateEndpoint

## Use this when

- You need a Fabric workspace to reach a data source, such as a SQL server, privately instead of over the public internet.
- You're setting up secure connectivity from a workspace to a resource that is locked down behind Azure Private Link.
- A data source owner or network administrator has asked that a workspace connect only through an approved private network path.
- You want to register a new private connection target for a workspace and give it a name and an approval request message so the target's owner can approve it.
- You need to associate specific fully qualified domain names with a new private connection so traffic to those names is routed privately.
- You're provisioning network isolation for a workspace on a Fabric capacity that supports managed private endpoints.
