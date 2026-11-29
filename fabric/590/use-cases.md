---
plane: Fabric
spotultra_id: "590"
operation_id: Items_DeleteSnowflakeDatabase
capability: databases/snowflake-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 590 — Items_DeleteSnowflakeDatabase

## 1. Retiring an unused Snowflake data connection

A workspace owner notices a Snowflake Database item that hasn't been used in months and wants to clean up the workspace. Deleting the item by its ID removes it, using the default soft-delete behavior so it can potentially be recovered if the item type supports it.

## 2. Permanently removing a misconfigured item

An engineer created a Snowflake Database item with the wrong connection details and wants it gone for good, with no chance of it being restored later. Deleting the item with `hardDelete` set to true permanently removes it beyond recovery.

## 3. Clearing a display name for reuse

A team wants to recreate a Snowflake Database item under the same display name as an existing one, but item display names must be unique in the workspace. Deleting the old item frees up that name so a new item can be created with it.
