---
plane: Fabric
spotultra_id: "428"
operation_id: ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints
capability: fabric-networking/managed-private-endpoints/list
method: GET
path: /v1/workspaces/{workspaceId}/managedPrivateEndpoints
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 428 — ManagedPrivateEndpoints_ListWorkspaceManagedPrivateEndpoints

## Use this when

- It needs to be confirmed which private network connections a workspace currently has set up.
- Before adding a new private connection to a data source, the existing ones on a workspace need to be reviewed to avoid duplicates.
- A workspace's private endpoints need to be audited to check their provisioning or approval status.
- It needs to be determined which data sources a workspace can reach privately, without going through public network access.
- Troubleshooting why a workspace can't reach an on-premises or private data source starts with reviewing what private endpoints already exist for it.
