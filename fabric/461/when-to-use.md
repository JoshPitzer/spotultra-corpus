---
plane: Fabric
spotultra_id: "461"
operation_id: Items_UpdateMirroredDatabase
capability: mirroring/mirrored-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 461 — Items_UpdateMirroredDatabase

## Use this when

- I want to rename an existing mirrored database.
- I need to update the description on a mirrored database so it better reflects what it mirrors.
- I'm cleaning up naming conventions across a workspace and need to rename a mirrored database to match.
- I want to add or correct a mirrored database's description for documentation purposes, without touching its mirroring configuration.
- I need to change just the display name of a mirrored database, leaving everything else about it untouched.
