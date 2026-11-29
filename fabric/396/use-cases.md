---
plane: Fabric
spotultra_id: "396"
operation_id: Items_UpdateKQLDatabase
capability: kql/kql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 396 — Items_UpdateKQLDatabase

## 1. Renaming a database after a team reorg

A workspace owner wants to rename a KQL database to match a new project naming convention. Updating the database's `displayName` by its ID changes the name without touching any of its data or schema.

## 2. Correcting an inaccurate description

Someone notices a KQL database's description no longer reflects what it's used for. Updating the database's `description` field replaces the outdated text with an accurate one.

## 3. Bulk-standardizing naming across databases

An administrator is aligning display names across several KQL databases to a consistent format. Updating each database's `displayName` in turn brings every one in line with the new convention, one item at a time.
