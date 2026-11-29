---
plane: Fabric
spotultra_id: "401"
operation_id: TableShortcuts_GetShortcut
capability: kql/table-shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 401 — TableShortcuts_GetShortcut

## Use this when

- You know a table shortcut's exact name and want to see its current configuration without listing every shortcut on the database.
- You want to confirm exactly which data source a specific shortcut points to and whether query acceleration is enabled for it.
- You're verifying that a shortcut was created or updated with the correct target details.
- An automated process needs to look up one shortcut's properties by name before deciding whether to delete or recreate it.
- You're troubleshooting a query against a specific shortcut and need to see its underlying target configuration.
