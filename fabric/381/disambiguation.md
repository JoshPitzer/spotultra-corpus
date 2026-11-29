---
plane: Fabric
spotultra_id: "381"
operation_id: OneLakeShortcuts_GetShortcut
capability: onelake/shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 381 — OneLakeShortcuts_GetShortcut

## Commonly confused with

### Fabric 377 — OneLakeShortcuts_ListShortcuts

This sibling returns every shortcut in the item, including ones in subfolders, rather than one shortcut already identified by path and name.

Choose Fabric 377 when: the path and name of the shortcut aren't already known, or the goal is to see all shortcuts in the item or under a starting path.
Choose this operation when: the exact path and name of one specific shortcut are already known and only that shortcut's details are needed.

### Fabric 378 — OneLakeShortcuts_CreateShortcut

This sibling creates a new shortcut, or updates an existing one's target, rather than just reading one.

Choose Fabric 378 when: a shortcut needs to be added or its target changed.
Choose this operation when: only reading a shortcut's current properties is needed, with no change intended.

### Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

This sibling creates multiple new shortcuts in one call rather than reading an existing one.

Choose Fabric 379 when: multiple new shortcuts need to be created at once.
Choose this operation when: the goal is to read one existing shortcut's properties, not create any.

### Fabric 380 — OneLakeShortcuts_DeleteShortcut

This sibling removes a shortcut rather than reading its properties.

Choose Fabric 380 when: the shortcut needs to be removed from the item.
Choose this operation when: the shortcut just needs to be inspected, with no removal intended.
