---
plane: Fabric
spotultra_id: "394"
operation_id: Items_DeleteKQLDatabase
capability: kql/kql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 394 — Items_DeleteKQLDatabase

## Commonly confused with

### Fabric 392 — Items_ListKQLDatabases

Sibling 392 returns all KQL databases in a workspace (GET) rather than removing one.

Choose Fabric 392 when: the goal is to see which KQL databases exist, not to remove any of them.
Choose this operation when: a specific, already-identified KQL database needs to be removed.

### Fabric 393 — Items_CreateKQLDatabase

Sibling 393 provisions a brand-new KQL database (POST) rather than removing an existing one.

Choose Fabric 393 when: a KQL database does not yet exist and needs to be created.
Choose this operation when: an existing KQL database needs to be removed from a workspace.

### Fabric 395 — Items_GetKQLDatabase

Sibling 395 retrieves the properties of a KQL database (GET) without removing it.

Choose Fabric 395 when: the database's own properties need to be read, leaving it in place.
Choose this operation when: the database itself needs to be removed from the workspace.

### Fabric 396 — Items_UpdateKQLDatabase

Sibling 396 changes the display name or description of an existing KQL database (PATCH) rather than removing it.

Choose Fabric 396 when: the database should keep existing but with a changed display name or description.
Choose this operation when: the database should no longer exist in the workspace.

### Fabric 397 — Items_GetKQLDatabaseDefinition

Sibling 397 retrieves the full definition payload of a KQL database (POST getDefinition) without removing it.

Choose Fabric 397 when: the schema and content of the database need to be read out before any other action.
Choose this operation when: the database itself is being removed, not just inspected.

### Fabric 402 — Items_UpdateKQLDatabaseDefinition

Sibling 402 overwrites the full definition payload of an existing KQL database (POST updateDefinition) rather than removing the database.

Choose Fabric 402 when: the database should keep existing but with a replaced schema or content.
Choose this operation when: the database itself needs to be deleted, not have its definition replaced.
