---
plane: Fabric
spotultra_id: "593"
operation_id: Items_GetSnowflakeDatabaseDefinition
capability: databases/snowflake-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 593 — Items_GetSnowflakeDatabaseDefinition

## Use this when

- You need the raw underlying definition content of a Snowflake Database item, not just its summary properties.
- You're exporting a Snowflake Database item's definition so it can be recreated in another workspace.
- You want to inspect the exact part files that make up a Snowflake Database item.
- You're building a source-control or version-control pipeline for Fabric items and need the item's definition content.
- You need to retrieve a Snowflake Database item's definition in a specific format.
- You're comparing a Snowflake Database item's definition against a known-good version to check for drift.
