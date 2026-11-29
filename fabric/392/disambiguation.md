---
plane: Fabric
spotultra_id: "392"
operation_id: Items_ListKQLDatabases
capability: kql/kql-database/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 392 — Items_ListKQLDatabases

## Commonly confused with

### Fabric 393 — Items_CreateKQLDatabase

Sibling 393 creates a brand-new KQL database in a workspace (POST) instead of returning the ones that already exist.

Choose Fabric 393 when: a new KQL database needs to be provisioned in a workspace.
Choose this operation when: the existing KQL databases in a workspace need to be enumerated.

### Fabric 394 — Items_DeleteKQLDatabase

Sibling 394 permanently or soft-deletes one specific KQL database by ID (DELETE) instead of returning the list of databases.

Choose Fabric 394 when: a specific, already-identified KQL database needs to be removed from a workspace.
Choose this operation when: the set of KQL databases in a workspace needs to be discovered or reviewed.

### Fabric 395 — Items_GetKQLDatabase

Sibling 395 retrieves the properties of one specific KQL database by ID (GET), not the full set of databases in the workspace.

Choose Fabric 395 when: the ID of the KQL database is already known and only its own properties are needed.
Choose this operation when: the caller does not yet know which KQL databases exist, or wants all of them.

### Fabric 396 — Items_UpdateKQLDatabase

Sibling 396 changes the display name or description of one specific KQL database by ID (PATCH) instead of listing databases.

Choose Fabric 396 when: an existing KQL database's display name or description needs to change.
Choose this operation when: the goal is only to see which KQL databases exist, not to modify one.

### Fabric 397 — Items_GetKQLDatabaseDefinition

Sibling 397 retrieves the full definition payload (schema and database parts) of one specific KQL database (POST getDefinition), not a list of databases.

Choose Fabric 397 when: the complete definition content of one already-identified KQL database is needed.
Choose this operation when: only the basic properties of every KQL database in a workspace are needed.

### Fabric 402 — Items_UpdateKQLDatabaseDefinition

Sibling 402 overwrites the full definition payload of one specific KQL database (POST updateDefinition) instead of listing databases.

Choose Fabric 402 when: the schema or content of an existing KQL database needs to be replaced.
Choose this operation when: the task is to discover or enumerate KQL databases, not modify any of them.
