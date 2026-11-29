---
plane: Fabric
spotultra_id: "503"
operation_id: Workspaces_SetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

## Use this when

1. I need to permit a specific external endpoint for outbound SQL, MySQL, or Web connections from a workspace.
2. I need to allow a workspace to reach another Fabric workspace outbound for a Lakehouse, Warehouse, FabricSql, or PowerPlatformDataflows connection.
3. I need to block all outbound cloud connections of a given type by default, with only explicitly approved endpoints or workspaces allowed through.
4. I'm configuring a workspace's outbound cloud connection rules right after enabling outbound access protection.
5. I need to revoke a previously approved external endpoint or workspace from a workspace's outbound connection allow list.
