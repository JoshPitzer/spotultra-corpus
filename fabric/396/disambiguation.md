---
plane: Fabric
spotultra_id: "396"
operation_id: Items_UpdateKQLDatabase
capability: kql/kql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 396 — Items_UpdateKQLDatabase

## Commonly confused with

### Fabric 392 — Items_ListKQLDatabases

Sibling 392 returns every KQL database in a workspace (GET) rather than changing one.

Choose Fabric 392 when: the goal is only to see which KQL databases exist, not to modify one.
Choose this operation when: an existing KQL database's display name or description needs to change.

### Fabric 393 — Items_CreateKQLDatabase

Sibling 393 provisions a brand-new KQL database (POST) rather than modifying an existing one.

Choose Fabric 393 when: the KQL database does not yet exist and must first be created.
Choose this operation when: an already-created KQL database's display name or description needs to change.

### Fabric 394 — Items_DeleteKQLDatabase

Sibling 394 removes a specific KQL database (DELETE) rather than changing its properties.

Choose Fabric 394 when: the database should no longer exist in the workspace.
Choose this operation when: the database should keep existing but with a changed display name or description.

### Fabric 395 — Items_GetKQLDatabase

Sibling 395 only reads a specific KQL database's properties (GET) without changing anything.

Choose Fabric 395 when: the current properties just need to be read, with nothing changed.
Choose this operation when: an existing KQL database's display name or description needs to change.

### Fabric 397 — Items_GetKQLDatabaseDefinition

Sibling 397 retrieves the full definition payload — schema and database parts — of a KQL database (POST getDefinition), not its display name or description.

Choose Fabric 397 when: the complete definition content of the database is needed, not just its metadata.
Choose this operation when: only the database's display name or description needs to change.

### Fabric 402 — Items_UpdateKQLDatabaseDefinition

Sibling 402 overwrites the full definition payload — schema and content — of a KQL database (POST updateDefinition), not just its display name or description.

Choose Fabric 402 when: the database's schema or content needs to be replaced.
Choose this operation when: only the database's display name or description needs to change, leaving its schema and content untouched.
