---
plane: Fabric
spotultra_id: "593"
operation_id: Items_GetSnowflakeDatabaseDefinition
capability: databases/snowflake-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 593 — Items_GetSnowflakeDatabaseDefinition

## 1. Exporting an item's definition to recreate it elsewhere

A platform engineer wants to set up an identical Snowflake Database item in a second workspace. Getting the definition of the existing item returns its structured parts, which can then be supplied when creating the new item in the target workspace.

## 2. Backing up an item's configuration before making changes

Before modifying a Snowflake Database item, an administrator wants a record of its current definition in case they need to roll back. Getting the definition captures the item's exact current part files and payloads for safekeeping.

## 3. Auditing an item's underlying configuration

A reviewer needs to verify precisely how a Snowflake Database item is defined, beyond what the summary properties show. Getting the definition returns the raw part files that make up the item, letting the reviewer inspect the base64-encoded payload content directly.
