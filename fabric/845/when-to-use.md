---
plane: Fabric
spotultra_id: "845"
operation_id: Items_GetShareDefinition
capability: shares/share/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 845 — Items_GetShareDefinition

## Use this when

- I want to see which assets, recipients and policies a share is configured with.
- I want to export a share's configuration to version control.
- I want to copy a share's setup to another share or workspace.
- I am about to change a share's definition and want the current one first.
