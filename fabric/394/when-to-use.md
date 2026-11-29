---
plane: Fabric
spotultra_id: "394"
operation_id: Items_DeleteKQLDatabase
capability: kql/kql-database/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 394 — Items_DeleteKQLDatabase

## Use this when

- You need to remove a KQL database that's no longer needed from a workspace.
- You want to soft-delete a KQL database so it can potentially still be recovered afterward.
- You need to permanently and irreversibly delete a KQL database, for example to free up a display name or satisfy a data-retention requirement.
- You're cleaning up test or temporary KQL databases created during development.
- You've identified a specific KQL database by its ID and want it gone from its workspace.
