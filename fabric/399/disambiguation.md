---
plane: Fabric
spotultra_id: "399"
operation_id: TableShortcuts_CreateShortcut
capability: kql/table-shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 399 — TableShortcuts_CreateShortcut

## Commonly confused with

### Fabric 398 — TableShortcuts_ListShortcuts

This sibling reads the shortcuts that already exist on the database rather than adding a new one.

Choose Fabric 398 when: the goal is to see the shortcuts already configured on the database.
Choose this operation when: the goal is to add a brand-new shortcut to the database.

### Fabric 400 — TableShortcuts_DeleteShortcut

This sibling removes an existing shortcut from the database rather than adding one.

Choose Fabric 400 when: a specific, already-existing shortcut needs to be removed.
Choose this operation when: a new shortcut needs to be added to the database.

### Fabric 401 — TableShortcuts_GetShortcut

This sibling retrieves the properties of one existing shortcut by name rather than creating a new one.

Choose Fabric 401 when: the shortcut already exists and only its stored properties need to be read.
Choose this operation when: the shortcut does not yet exist and needs to be created.
