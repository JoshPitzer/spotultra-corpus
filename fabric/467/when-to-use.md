---
plane: Fabric
spotultra_id: "467"
operation_id: Items_UpdateMirroredDatabaseDefinition
capability: mirroring/mirrored-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 467 — Items_UpdateMirroredDatabaseDefinition

## Use this when

- I have a new or revised mirroring configuration and want to apply it to an existing mirrored database.
- I need to change what tables or sources a mirrored database mirrors by replacing its definition.
- I'm restoring a mirrored database's definition from a backup taken earlier.
- I want to promote a mirroring configuration that was developed and tested elsewhere into this mirrored database.
- I need to overwrite a mirrored database's current definition entirely with a new one, rather than editing it piecemeal.
