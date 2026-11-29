---
plane: Fabric
spotultra_id: "400"
operation_id: TableShortcuts_DeleteShortcut
capability: kql/table-shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 400 — TableShortcuts_DeleteShortcut

## Commonly confused with

### Fabric 398 — TableShortcuts_ListShortcuts

This sibling reads the full set of existing shortcuts rather than removing one.

Choose Fabric 398 when: the goal is to see which shortcuts exist on the database, for example to find the exact name of the one to remove.
Choose this operation when: the shortcut's name is already known and it needs to be removed.

### Fabric 399 — TableShortcuts_CreateShortcut

This sibling adds a new shortcut to the database rather than removing an existing one.

Choose Fabric 399 when: a new shortcut needs to be added to the database.
Choose this operation when: an existing shortcut needs to be removed from the database.

### Fabric 401 — TableShortcuts_GetShortcut

This sibling retrieves a single shortcut's properties by name rather than removing it.

Choose Fabric 401 when: the goal is only to read a shortcut's current properties, leaving it in place.
Choose this operation when: the goal is to permanently remove the named shortcut.
