---
plane: Fabric
spotultra_id: "400"
operation_id: TableShortcuts_DeleteShortcut
capability: kql/table-shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 400 — TableShortcuts_DeleteShortcut

## 1. Retiring access to a decommissioned data source

A data source that a KQL database previously accessed through a shortcut is being retired, and the team wants to clean up the now-unused reference. Deleting the shortcut by name removes it from the database without affecting the data source itself, wherever it still exists.

## 2. Correcting a misconfigured shortcut

An engineer created a table shortcut with the wrong target details and wants to remove it before creating a corrected version. Deleting the shortcut by name clears the mistaken entry so a new one can be created cleanly.

## 3. Routine cleanup of unused shortcuts

During periodic database maintenance, an administrator reviews the list of table shortcuts and finds several that are no longer referenced by any query. Deleting each unused shortcut by name keeps the database's shortcut inventory current and free of clutter.
