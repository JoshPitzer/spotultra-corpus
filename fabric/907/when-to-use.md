---
plane: Fabric
spotultra_id: "907"
operation_id: Items_Initialize_Share_(beta)
capability: shares/share/initialize-share
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/initializeShare?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 907 — Items_Initialize_Share_(beta)

## Use this when

- I created a share without content and want to set its assets and recipients in one step.
- I want the share to get its first content and recipients atomically, so it is never half configured.
- I want to set an expiration at the same time as the first assets and recipients.
