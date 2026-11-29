---
plane: Fabric
spotultra_id: "380"
operation_id: OneLakeShortcuts_DeleteShortcut
capability: onelake/shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 380 — OneLakeShortcuts_DeleteShortcut

## Commonly confused with

### Fabric 377 — OneLakeShortcuts_ListShortcuts

This sibling lists the shortcuts in the item rather than removing one.

Choose Fabric 377 when: the goal is to discover which shortcuts exist, for example to find the path and name of the one to remove.
Choose this operation when: the path and name of the shortcut to remove are already known.

### Fabric 378 — OneLakeShortcuts_CreateShortcut

This sibling creates a shortcut, the inverse of this delete.

Choose Fabric 378 when: a new shortcut needs to be added, or an existing one's target needs to be changed in place.
Choose this operation when: an existing shortcut needs to be removed entirely.

### Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

This sibling creates multiple shortcuts in one call rather than deleting a shortcut.

Choose Fabric 379 when: several new shortcuts need to be added to the item at once.
Choose this operation when: a single existing shortcut needs to be removed.

### Fabric 381 — OneLakeShortcuts_GetShortcut

This sibling reads a shortcut's properties rather than removing it.

Choose Fabric 381 when: the goal is to inspect a shortcut's current target and settings before deciding what to do with it.
Choose this operation when: the shortcut is to be removed from the item, not just read.
