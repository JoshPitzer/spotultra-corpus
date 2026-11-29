---
plane: Fabric
spotultra_id: "462"
operation_id: Items_GetMirroredDatabaseDefinition
capability: mirroring/mirrored-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 462 — Items_GetMirroredDatabaseDefinition

## Use this when

- I need to see the actual mirroring configuration behind a mirrored database, not just its name and summary properties.
- I want to export a mirrored database's definition so it can be reviewed, versioned, or copied into another workspace.
- I'm troubleshooting a mirrored database's behavior and need to inspect exactly what it's configured to mirror.
- I want to back up a mirrored database's definition before making changes to it.
- I need the current definition of a mirrored database as the starting point for an update, so I can modify it before writing it back.
- I'm auditing a mirrored database's configuration to confirm it matches what's expected.
