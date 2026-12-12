---
plane: Fabric
spotultra_id: "877"
operation_id: Assets_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 877 — Assets_List_(beta)

## Use this when

- I want to see which items a share I own currently offers.
- I need an asset's item reference before removing it from a share.
- I want to check how each asset is shared, as a mirrored OneLake item or as itself.
- I want to confirm that items I added to a share are there and when they were added.
