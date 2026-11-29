---
plane: Fabric
spotultra_id: "380"
operation_id: OneLakeShortcuts_DeleteShortcut
capability: onelake/shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 380 — OneLakeShortcuts_DeleteShortcut

## Use this when

- Someone wants to remove a shortcut from a Fabric item that is no longer needed, without touching the data it points to.
- Someone is cleaning up a lakehouse or other item that has an outdated or misconfigured shortcut and wants it gone from the item's folder tree.
- Someone is decommissioning an integration with an external system and wants to sever the item's reference to it, while leaving the external data itself untouched.
- Someone has replaced a shortcut's target by other means and just needs the old, now-redundant shortcut removed.
- Someone knows exactly which shortcut to remove, by its path and name, and wants a targeted removal rather than any broader cleanup.
