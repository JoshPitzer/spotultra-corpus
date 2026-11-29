---
plane: Fabric
spotultra_id: "401"
operation_id: TableShortcuts_GetShortcut
capability: kql/table-shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 401 — TableShortcuts_GetShortcut

## Commonly confused with

### Fabric 398 — TableShortcuts_ListShortcuts

This sibling returns every shortcut on the database rather than one named shortcut.

Choose Fabric 398 when: the shortcut's exact name isn't known yet, or the goal is to see all shortcuts on the database at once.
Choose this operation when: the shortcut's exact name is already known and only its properties are needed.

### Fabric 399 — TableShortcuts_CreateShortcut

This sibling creates a brand-new shortcut rather than reading an existing one.

Choose Fabric 399 when: the shortcut does not yet exist and needs to be created.
Choose this operation when: the shortcut already exists and its current properties need to be read.

### Fabric 400 — TableShortcuts_DeleteShortcut

This sibling removes the named shortcut rather than reading its properties.

Choose Fabric 400 when: the goal is to permanently remove the named shortcut.
Choose this operation when: the goal is only to read the shortcut's current properties, leaving it in place.
