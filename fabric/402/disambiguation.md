---
plane: Fabric
spotultra_id: "402"
operation_id: Items_UpdateKQLDatabaseDefinition
capability: kql/kql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 402 — Items_UpdateKQLDatabaseDefinition

## Commonly confused with

### Fabric 392 — Items_ListKQLDatabases

Sibling 392 returns basic properties for every KQL database in a workspace (GET) rather than replacing one database's schema or content.

Choose Fabric 392 when: the task is to discover or enumerate KQL databases, not modify any of them.
Choose this operation when: the schema or content of an existing KQL database needs to be replaced.

### Fabric 393 — Items_CreateKQLDatabase

Sibling 393 provisions a brand-new KQL database (POST), optionally with an initial definition, rather than replacing an existing database's definition.

Choose Fabric 393 when: the KQL database does not yet exist in the workspace and needs to be created for the first time.
Choose this operation when: an already-existing KQL database's schema or content needs to be replaced.

### Fabric 394 — Items_DeleteKQLDatabase

Sibling 394 removes a specific KQL database (DELETE) rather than replacing its definition.

Choose Fabric 394 when: the database itself needs to be deleted, not have its definition replaced.
Choose this operation when: the database should keep existing but with a replaced schema or content.

### Fabric 395 — Items_GetKQLDatabase

Sibling 395 only reads a specific KQL database's basic properties (GET) without changing its schema or content.

Choose Fabric 395 when: the goal is only to read the database's current properties, not modify anything.
Choose this operation when: the database's schema or content needs to be replaced.

### Fabric 396 — Items_UpdateKQLDatabase

Sibling 396 changes only the display name or description of a KQL database (PATCH), leaving its schema and content untouched.

Choose Fabric 396 when: only the database's display name or description needs to change, leaving its schema and content untouched.
Choose this operation when: the database's schema or content needs to be replaced.

### Fabric 397 — Items_GetKQLDatabaseDefinition

Sibling 397 retrieves a KQL database's existing definition (POST getDefinition) rather than replacing it.

Choose Fabric 397 when: the database's existing schema or content needs to be read out, not changed.
Choose this operation when: the database's schema or content needs to be replaced with a new definition.
