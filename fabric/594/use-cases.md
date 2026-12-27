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

## 1. Sending a saved definition

An administrator previously exported a Snowflake Database item's definition before making risky changes, and now the item needs to be reverted. They send the saved parts, then read the definition back to see whether the item changed.

## 2. Applying a definition edited outside Fabric

An engineer has edited a Snowflake Database item's definition parts locally, as part of a source-controlled workflow, and now needs those changes reflected in the live Fabric item. They send the edited parts, then read the definition back to see whether the item changed.

## 3. Sending a definition from a deployment pipeline

A CI/CD pipeline maintains the canonical definition for a set of Fabric items and needs to push the latest version into a Snowflake Database item as part of a deployment. It sends that content, then reads the definition back to see whether the item changed.
