---
plane: Fabric
spotultra_id: "594"
operation_id: Items_UpdateSnowflakeDatabaseDefinition
capability: databases/snowflake-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 594 — Items_UpdateSnowflakeDatabaseDefinition

## 1. Restoring an item from a saved backup

An administrator previously exported a Snowflake Database item's definition before making risky changes, and now the item needs to be reverted. Updating the item's definition with the saved parts restores it to its earlier structure.

## 2. Applying a definition edited outside Fabric

An engineer has edited a Snowflake Database item's definition parts locally, as part of a source-controlled workflow, and now needs those changes reflected in the live Fabric item. Updating the item's definition pushes the edited parts into the item.

## 3. Syncing an item to match a deployment pipeline's source of truth

A CI/CD pipeline maintains the canonical definition for a set of Fabric items and needs to push the latest version into a Snowflake Database item as part of a deployment. Updating the item's definition applies that canonical content directly to the item.
