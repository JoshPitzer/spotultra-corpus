---
plane: Fabric
spotultra_id: "502"
operation_id: Workspaces_GetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

## Use this when

1. I want to see which cloud connection types a workspace with outbound access protection is currently permitted to use.
2. I need to check whether a specific external hostname or endpoint is on a workspace's outbound allow list for a connection type like SQL or Web.
3. I need to confirm whether another workspace is on the allowed-workspaces list for a Lakehouse, Warehouse, FabricSql, or PowerPlatformDataflows connection.
4. I'm troubleshooting why a data pipeline can't reach an external connection and need to see the workspace's current outbound connection rules.
5. I need the current outbound cloud connection rules and ETag before adding, removing, or replacing them.
