---
plane: Fabric
spotultra_id: "377"
operation_id: OneLakeShortcuts_ListShortcuts
capability: onelake/shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 377 — OneLakeShortcuts_ListShortcuts

## Commonly confused with

### Fabric 378 — OneLakeShortcuts_CreateShortcut

This sibling creates a single new shortcut (or updates one that already exists at the same name and path) rather than listing existing shortcuts.

Choose Fabric 378 when: the goal is to add a new shortcut to the item, or to change what an existing one points to.
Choose this operation when: the goal is to see what shortcuts already exist in the item, not to add or change one.

### Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

This sibling creates multiple shortcuts in a single call rather than listing existing shortcuts.

Choose Fabric 379 when: the goal is to add many shortcuts to the item at once, in one request.
Choose this operation when: the goal is to read back what shortcuts are already present, not to create any.

### Fabric 380 — OneLakeShortcuts_DeleteShortcut

This sibling removes one specific existing shortcut, identified by its exact path and name, rather than listing all shortcuts.

Choose Fabric 380 when: a particular shortcut, already known by its path and name, needs to be removed from the item.
Choose this operation when: the goal is to discover which shortcuts exist, not to remove one.

### Fabric 381 — OneLakeShortcuts_GetShortcut

This sibling retrieves the properties of one specific shortcut identified by its exact path and name, rather than returning the full set of shortcuts in the item.

Choose Fabric 381 when: the path and name of a particular shortcut are already known and only that shortcut's details are needed.
Choose this operation when: the full set of shortcuts in the item (or a subtree of it) needs to be discovered, not just one already-identified shortcut.
