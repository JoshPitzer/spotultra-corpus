---
plane: Fabric
spotultra_id: "393"
operation_id: Items_CreateKQLDatabase
capability: kql/kql-database/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 393 — Items_CreateKQLDatabase

## Commonly confused with

### Fabric 392 — Items_ListKQLDatabases

Sibling 392 returns the KQL databases that already exist in a workspace (GET) instead of provisioning a new one.

Choose Fabric 392 when: the existing KQL databases in a workspace need to be enumerated.
Choose this operation when: a new KQL database needs to be provisioned in a workspace.

### Fabric 394 — Items_DeleteKQLDatabase

Sibling 394 removes an existing KQL database by ID (DELETE) instead of provisioning a new one.

Choose Fabric 394 when: a specific, already-existing KQL database needs to be removed from a workspace.
Choose this operation when: a KQL database does not yet exist and needs to be created.

### Fabric 395 — Items_GetKQLDatabase

Sibling 395 retrieves the properties of one existing KQL database by ID (GET) instead of creating a new database.

Choose Fabric 395 when: an already-existing KQL database's own properties need to be read.
Choose this operation when: no matching KQL database exists yet and one needs to be provisioned.

### Fabric 396 — Items_UpdateKQLDatabase

Sibling 396 changes the display name or description of an existing KQL database (PATCH) instead of provisioning a new one.

Choose Fabric 396 when: an already-created KQL database's display name or description needs to change.
Choose this operation when: the KQL database does not yet exist and must first be created.

### Fabric 397 — Items_GetKQLDatabaseDefinition

Sibling 397 retrieves the full definition payload of an existing KQL database (POST getDefinition) instead of creating a new one.

Choose Fabric 397 when: the schema and content of an already-existing KQL database need to be read out.
Choose this operation when: a new KQL database, optionally seeded with an initial definition, needs to be provisioned.

### Fabric 402 — Items_UpdateKQLDatabaseDefinition

Sibling 402 overwrites the full definition payload of an existing KQL database (POST updateDefinition) instead of creating a new one.

Choose Fabric 402 when: an already-existing KQL database's schema or content needs to be replaced.
Choose this operation when: the KQL database does not yet exist in the workspace and needs to be created for the first time.
