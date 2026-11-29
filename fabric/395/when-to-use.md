---
plane: Fabric
spotultra_id: "395"
operation_id: Items_GetKQLDatabase
capability: kql/kql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 395 — Items_GetKQLDatabase

## Use this when

- You already know a KQL database's ID and want to see its current display name, description, or other properties.
- You need the query service URI or ingestion service URI for one specific KQL database.
- You want to confirm a KQL database still exists and is reachable before running an operation against it.
- You need to check a specific database's type (ReadWrite versus Shortcut) or its parent eventhouse ID.
- You want to look up a KQL database's sensitivity label or applied tags.
- You need to verify the folder a specific KQL database currently lives in.
