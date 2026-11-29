---
plane: Fabric
spotultra_id: "398"
operation_id: TableShortcuts_ListShortcuts
capability: kql/table-shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 398 — TableShortcuts_ListShortcuts

## Commonly confused with

### Fabric 399 — TableShortcuts_CreateShortcut

This sibling creates a brand-new table shortcut on the database rather than reading the existing ones.

Choose Fabric 399 when: the goal is to add a new shortcut whose target is an ADLS Gen2, Amazon S3, Azure Blob Storage, Google Cloud Storage, OneLake, or S3 compatible location.
Choose this operation when: the goal is to see the shortcuts that already exist on the database.

### Fabric 400 — TableShortcuts_DeleteShortcut

This sibling removes one named shortcut from the database rather than reading the existing ones.

Choose Fabric 400 when: a specific shortcut, identified by name, needs to be removed from the database.
Choose this operation when: the goal is to see the full set of shortcuts still on the database, not to remove one.

### Fabric 401 — TableShortcuts_GetShortcut

This sibling retrieves the properties of one named shortcut rather than the full set.

Choose Fabric 401 when: the shortcut's name is already known and only that single shortcut's properties are needed.
Choose this operation when: the goal is to enumerate every shortcut on the database, not to look up one by name.
