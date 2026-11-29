---
plane: Fabric
spotultra_id: "397"
operation_id: Items_GetKQLDatabaseDefinition
capability: kql/kql-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 397 — Items_GetKQLDatabaseDefinition

## Use this when

- You need the full schema and content of a KQL database, not just its display name or connection details.
- You're exporting a KQL database's definition so it can be recreated elsewhere or checked into source control.
- You want to review the tables, functions, and other objects defined in a KQL database before making changes.
- You need to compare a database's current definition against a previous version.
- You're building a backup or migration workflow that captures a database's full configuration.
- You want to inspect the raw definition parts of a database as a starting point before overwriting them.
