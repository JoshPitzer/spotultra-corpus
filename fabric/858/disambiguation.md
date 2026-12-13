---
plane: Fabric
spotultra_id: "858"
operation_id: Items_DeletePostgreSQLDatabase
capability: databases/postgresql-database/delete-postgre-sql-database
method: DELETE
path: /v1/workspaces/{workspaceId}/postgreSQLDatabases/{postgreSQLDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 858 — Items_DeletePostgreSQLDatabase

## Commonly confused with

### Fabric 890 — Items_UpdatePostgreSQLDatabase

fabric/890 renames a PostgreSQL database or changes its description and keeps it; this operation removes it permanently.

Choose Fabric 890 when: the database should stay and only its name or description change.

### Fabric 348 — Items_DeleteItem

fabric/348 is the generic item delete for any item type; this operation is the PostgreSQL database route.

Choose Fabric 348 when: you are deleting items of several types generically.

### Fabric 618 — Items_DeleteSQLDatabase

fabric/618 deletes a Fabric SQL database, a different item type.

Choose Fabric 618 when: the item is a SQL database.

### Fabric 177 — Items_DeleteCosmosDBDatabase

fabric/177 deletes a Cosmos DB database item.

Choose Fabric 177 when: the item is a Cosmos DB database.

### Fabric 459 — Items_DeleteMirroredDatabase

fabric/459 deletes a mirrored database item.

Choose Fabric 459 when: the item is a mirrored database.
