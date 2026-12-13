---
plane: Fabric
spotultra_id: "880"
operation_id: Items_List_Assets_(beta)
capability: shares/share-subscription/list-assets
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/assets?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 880 — Items_List_Assets_(beta)

## Use this when

- I subscribed to a share and want to find the items it created in my workspace.
- I need the item IDs of shared data so I can query or connect to it.
- I want to check which items a synchronization added.
- A provisioned item got a different name than expected and I need to find it.
