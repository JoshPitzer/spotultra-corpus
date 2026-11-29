---
plane: Fabric
spotultra_id: "460"
operation_id: Items_GetMirroredDatabase
capability: mirroring/mirrored-database/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 460 — Items_GetMirroredDatabase

## Use this when

- I already know a mirrored database's ID and want to see its current display name, description, or folder.
- I need the OneLake path to a specific mirrored database's tables directory.
- I want to check the SQL endpoint connection details for one mirrored database.
- I need to confirm whether a mirrored database has a sensitivity label applied, and which one.
- I want to check a mirrored database's default schema setting before querying its data.
- I'm verifying that a specific mirrored database item still exists and reading its basic properties.
