---
plane: Fabric
spotultra_id: "467"
operation_id: Items_UpdateMirroredDatabaseDefinition
capability: mirroring/mirrored-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 467 — Items_UpdateMirroredDatabaseDefinition

## 1. Adding a new table to what a mirrored database mirrors

A source database gains a new table that also needs to be mirrored. Updating the mirrored database's definition with a revised `parts` payload that includes the new table applies the change.

## 2. Restoring a mirroring configuration from a saved backup

A mirrored database's definition was changed in a way that broke replication, and a backup of the earlier working definition exists. Applying that backup's `definition` content through this operation restores the working configuration.

## 3. Promoting a tested mirroring configuration into a target workspace

A mirroring configuration was developed and validated in a lower environment and now needs to be applied to the corresponding mirrored database in a target workspace. Supplying that configuration's definition overrides the target item's current one.
