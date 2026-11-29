---
plane: Fabric
spotultra_id: "592"
operation_id: Items_UpdateSnowflakeDatabase
capability: databases/snowflake-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 592 — Items_UpdateSnowflakeDatabase

## 1. Correcting a typo in an item's display name

Shortly after creating a Snowflake Database item, a workspace member notices the display name has a typo. Updating the item with the corrected `displayName` fixes it without needing to recreate the item.

## 2. Documenting an item's purpose for teammates

A workspace owner wants other team members to understand what a Snowflake Database item is for at a glance. Updating the item's `description` field with a clear explanation makes that purpose visible to anyone who views the item.

## 3. Standardizing naming conventions across a workspace

An administrator is renaming a set of Snowflake Database items to follow a new naming convention. Updating each item's `displayName` in turn brings them in line with the convention without disturbing their underlying Snowflake connections or data.
