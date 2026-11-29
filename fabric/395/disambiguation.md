---
plane: Fabric
spotultra_id: "395"
operation_id: Items_GetKQLDatabase
capability: kql/kql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 395 — Items_GetKQLDatabase

## Commonly confused with

### Fabric 392 — Items_ListKQLDatabases

Sibling 392 returns every KQL database in a workspace (GET) rather than one specific database by ID.

Choose Fabric 392 when: the caller does not yet know which KQL databases exist, or wants all of them.
Choose this operation when: the ID of the KQL database is already known and only its own properties are needed.

### Fabric 393 — Items_CreateKQLDatabase

Sibling 393 provisions a brand-new KQL database (POST) rather than reading an existing one's properties.

Choose Fabric 393 when: no matching KQL database exists yet and one needs to be provisioned.
Choose this operation when: an already-existing KQL database's own properties need to be read.

### Fabric 394 — Items_DeleteKQLDatabase

Sibling 394 removes a specific KQL database by ID (DELETE) rather than reading its properties.

Choose Fabric 394 when: the database itself needs to be removed from the workspace.
Choose this operation when: the database's own properties need to be read, leaving it in place.

### Fabric 396 — Items_UpdateKQLDatabase

Sibling 396 changes the display name or description of a specific KQL database (PATCH) rather than only reading it.

Choose Fabric 396 when: an existing KQL database's display name or description needs to change.
Choose this operation when: the current properties just need to be read, with nothing changed.

### Fabric 397 — Items_GetKQLDatabaseDefinition

Sibling 397 retrieves the full definition payload — schema and database parts — of a KQL database (POST getDefinition), not its basic properties.

Choose Fabric 397 when: the complete definition content (schema, tables, scripts) of the database is needed.
Choose this operation when: only the database's basic properties, such as display name and connection URIs, are needed.

### Fabric 402 — Items_UpdateKQLDatabaseDefinition

Sibling 402 overwrites the full definition payload of a KQL database (POST updateDefinition) rather than reading its properties.

Choose Fabric 402 when: the database's schema or content needs to be replaced.
Choose this operation when: the goal is only to read the database's current properties, not modify anything.
