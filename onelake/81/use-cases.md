---
plane: OneLake
spotultra_id: "81"
operation_id: OneLakeTable_GetAdditionalMetadata
capability: onelake/table-metadata/get-additional-metadata
method: GET
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 81 — OneLakeTable_GetAdditionalMetadata

## 1. Show table documentation in a catalog tool

A data catalog lists a lakehouse's tables with onelake/68 and, for each one, reads the description, owner tag and column descriptions with onelake/81 to display alongside the table.

## 2. Update one tag without losing the rest

A steward reads the current metadata with onelake/81, changes the `owner` tag in the returned document, sends the whole document back with onelake/82, and reads it again with onelake/81 to confirm.

## 3. Read metadata through a shortcut

An analyst working in a lakehouse that holds a table shortcut calls onelake/81 with the shortcut's own workspace, item, schema and table, and gets the source table's descriptions.
