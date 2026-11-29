---
plane: Fabric
spotultra_id: "400"
operation_id: TableShortcuts_DeleteShortcut
capability: kql/table-shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 400 — TableShortcuts_DeleteShortcut

## Use this when

- A table shortcut on a KQL database is no longer needed and should be removed.
- You're decommissioning access to an external data source and want to remove the shortcut that referenced it, without deleting the actual data.
- You created a shortcut with the wrong name or target and need to remove it before recreating it correctly.
- You're cleaning up unused or stale shortcuts as part of routine database maintenance.
- An automated data-lifecycle process needs to programmatically retire a shortcut by name once its data source is retired.
