---
plane: Fabric
spotultra_id: "398"
operation_id: TableShortcuts_ListShortcuts
capability: kql/table-shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 398 — TableShortcuts_ListShortcuts

## Use this when

- You want a full inventory of every table shortcut currently configured on a KQL database.
- You need to check which external or OneLake data sources a KQL database is shortcut-linked to before making changes.
- You're auditing whether query acceleration is enabled across a database's shortcuts.
- You want to confirm a shortcut was created successfully by seeing it appear in the full list.
- You're building a report or dashboard that inventories a KQL database's shortcut targets (ADLS Gen2, Amazon S3, Azure Blob Storage, Google Cloud Storage, OneLake, or S3 compatible) across many shortcuts at once.
- You need to page through a large number of shortcuts on a database using a continuation token.
