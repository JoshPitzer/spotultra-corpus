---
plane: Fabric
spotultra_id: "378"
operation_id: OneLakeShortcuts_CreateShortcut
capability: onelake/shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 378 — OneLakeShortcuts_CreateShortcut

## Commonly confused with

### Fabric 377 — OneLakeShortcuts_ListShortcuts

This sibling lists the shortcuts already present in the item rather than creating or updating one.

Choose Fabric 377 when: the goal is to see what shortcuts already exist in the item, including ones in subfolders.
Choose this operation when: the goal is to add a new shortcut, or update one already at the same name and path.

### Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

This sibling creates multiple shortcuts in a single call, using a preview, long-running bulk-create endpoint, rather than this operation's single-shortcut creation.

Choose Fabric 379 when: many shortcuts need to be created in one request instead of one at a time.
Choose this operation when: only one shortcut needs to be created or updated.

### Fabric 380 — OneLakeShortcuts_DeleteShortcut

This sibling removes an existing shortcut, the inverse of creating one.

Choose Fabric 380 when: an existing shortcut, identified by its path and name, needs to be removed from the item.
Choose this operation when: a shortcut needs to be added, or an existing one's target needs to be changed.

### Fabric 381 — OneLakeShortcuts_GetShortcut

This sibling retrieves the properties of an existing shortcut rather than creating or changing one.

Choose Fabric 381 when: the goal is only to read back the details of a shortcut that already exists.
Choose this operation when: the goal is to add a new shortcut or change what an existing one points to.
