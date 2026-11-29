---
plane: Fabric
spotultra_id: "401"
operation_id: TableShortcuts_GetShortcut
capability: kql/table-shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 401 — TableShortcuts_GetShortcut

## 1. Verifying a shortcut's target after creation

After creating a table shortcut, an engineer wants to confirm the exact connection details and query-acceleration setting that were actually stored, without paging through the database's full shortcut list. Getting the shortcut by its known name returns its current properties directly.

## 2. Troubleshooting queries against a specific shortcut

A query against a table shortcut is returning unexpected results, and the engineer suspects it points at the wrong data source. Getting the shortcut's properties by name reveals exactly which target — and which path, bucket, or container — the shortcut currently resolves to.

## 3. Checking a shortcut before deciding whether to remove it

Before deleting a shortcut that appears unused, an administrator wants to double-check its target and settings first. Getting the shortcut by name shows its current configuration so the decision to delete it is made with full information.
