---
plane: Fabric
spotultra_id: "381"
operation_id: OneLakeShortcuts_GetShortcut
capability: onelake/shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 381 — OneLakeShortcuts_GetShortcut

## Use this when

- Someone already knows the path and name of a specific shortcut and wants to see exactly what it points to.
- Someone wants to confirm a shortcut's current target details — the connection, account, or bucket it references — before deciding to change or remove it.
- Someone needs to check whether a shortcut has a transform applied to it, and what that transform's settings are.
- Someone is troubleshooting why a particular shortcut isn't behaving as expected and needs its exact configuration.
- Someone wants to verify a shortcut was created with the correct target right after creating it, by name and path.
