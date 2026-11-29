---
plane: Fabric
spotultra_id: "397"
operation_id: Items_GetKQLDatabaseDefinition
capability: kql/kql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 397 — Items_GetKQLDatabaseDefinition

## Commonly confused with

### Fabric 392 — Items_ListKQLDatabases

Sibling 392 returns basic properties for every KQL database in a workspace (GET), not the full definition content of one database.

Choose Fabric 392 when: only the basic properties of every KQL database in a workspace are needed.
Choose this operation when: the complete definition content of one already-identified KQL database is needed.

### Fabric 393 — Items_CreateKQLDatabase

Sibling 393 provisions a brand-new KQL database (POST), optionally seeded with a definition, rather than reading an existing one's definition.

Choose Fabric 393 when: a new KQL database, optionally seeded with an initial definition, needs to be provisioned.
Choose this operation when: the schema and content of an already-existing KQL database need to be read out.

### Fabric 394 — Items_DeleteKQLDatabase

Sibling 394 removes a specific KQL database (DELETE) rather than reading its definition.

Choose Fabric 394 when: the database itself is being removed, not just inspected.
Choose this operation when: the schema and content of the database need to be read out before any other action.

### Fabric 395 — Items_GetKQLDatabase

Sibling 395 returns only the database's basic properties, such as display name and connection URIs (GET), not its full definition content.

Choose Fabric 395 when: only the database's basic properties, such as display name and connection URIs, are needed.
Choose this operation when: the complete definition content (schema, tables, scripts) of the database is needed.

### Fabric 396 — Items_UpdateKQLDatabase

Sibling 396 changes only the display name or description of a KQL database (PATCH), not its definition content.

Choose Fabric 396 when: only the database's display name or description needs to change.
Choose this operation when: the complete definition content of the database needs to be read, not just its metadata.

### Fabric 402 — Items_UpdateKQLDatabaseDefinition

Sibling 402 overwrites the full definition payload of a KQL database (POST updateDefinition) instead of reading it.

Choose Fabric 402 when: the database's schema or content needs to be replaced.
Choose this operation when: the database's existing schema or content needs to be read out, not changed.
