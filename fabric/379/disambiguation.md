---
plane: Fabric
spotultra_id: "379"
operation_id: OneLakeShortcuts_CreatesShortcutsInBulk
capability: onelake/shortcuts/bulk-create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

## Commonly confused with

### Fabric 377 — OneLakeShortcuts_ListShortcuts

This sibling lists shortcuts already present in the item rather than creating new ones.

Choose Fabric 377 when: the goal is to see what shortcuts already exist in the item.
Choose this operation when: the goal is to create multiple new shortcuts in one request.

### Fabric 378 — OneLakeShortcuts_CreateShortcut

This sibling creates (or updates) a single shortcut per call, using a synchronous, generally-available endpoint, rather than this operation's preview batch creation of multiple shortcuts.

Choose Fabric 378 when: only one shortcut needs to be created or updated, and a synchronous result is wanted.
Choose this operation when: multiple shortcuts need to be created together in a single request, accepting that this is a preview, long-running operation.

### Fabric 380 — OneLakeShortcuts_DeleteShortcut

This sibling removes one existing shortcut rather than creating multiple new ones.

Choose Fabric 380 when: an existing shortcut, identified by its path and name, needs to be removed.
Choose this operation when: a batch of new shortcuts needs to be added to the item.

### Fabric 381 — OneLakeShortcuts_GetShortcut

This sibling retrieves the properties of one existing shortcut rather than creating any.

Choose Fabric 381 when: only the details of one already-existing shortcut are needed.
Choose this operation when: multiple new shortcuts need to be created in the item at once.
