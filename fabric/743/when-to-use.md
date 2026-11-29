---
plane: Fabric
spotultra_id: "743"
operation_id: Items_DeleteShare
capability: shares/share/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 743 — Items_DeleteShare

## Use this when

- I no longer want to offer a share and want to remove the Share item.
- I am cleaning up test shares left in a workspace.
- I created a share by mistake and want to delete it.
