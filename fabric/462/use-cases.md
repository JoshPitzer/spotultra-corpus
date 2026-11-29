---
plane: Fabric
spotultra_id: "462"
operation_id: Items_GetMirroredDatabaseDefinition
capability: mirroring/mirrored-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 462 — Items_GetMirroredDatabaseDefinition

## 1. Exporting a mirroring configuration for reuse elsewhere

A team wants to replicate a working mirrored database's configuration in another workspace. Retrieving the definition gives them the exact `parts` payload they can later use to create or update a mirrored database elsewhere with the same mirroring configuration.

## 2. Reviewing what a mirrored database is actually configured to mirror

Before changing a mirrored database, an engineer wants to see exactly what its current mirroring configuration specifies, rather than guessing from its name and description. Retrieving the definition returns the full structured content it mirrors from.

## 3. Taking a backup of a mirrored database's definition before an update

A caller is about to overwrite a mirrored database's definition and wants a safety copy of the current one first, in case the change needs to be reverted. Retrieving the definition captures its current `parts` payload before the update proceeds.
