---
plane: Fabric
spotultra_id: "396"
operation_id: Items_UpdateKQLDatabase
capability: kql/kql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 396 — Items_UpdateKQLDatabase

## Use this when

- You need to rename an existing KQL database to something more descriptive or consistent with a naming convention.
- You want to update or correct the description text on a KQL database.
- You're standardizing display names across KQL databases after a reorganization.
- You need to clear or shorten a KQL database's description to stay within the character limit.
- You want to change a database's display name or description without touching its schema, data, or connection details.
