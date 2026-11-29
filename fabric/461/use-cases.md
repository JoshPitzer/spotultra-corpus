---
plane: Fabric
spotultra_id: "461"
operation_id: Items_UpdateMirroredDatabase
capability: mirroring/mirrored-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 461 — Items_UpdateMirroredDatabase

## 1. Renaming a mirrored database to match a naming convention

A workspace adopts a new naming standard for its items, and an existing mirrored database's display name doesn't fit. Updating the item's `displayName` renames it without touching its mirroring configuration.

## 2. Documenting what a mirrored database mirrors

A mirrored database was created without a description, and a teammate now wants it clearly labeled. Updating the item's `description` adds that context for anyone browsing the workspace.

## 3. Correcting a typo in a mirrored database's display name

Someone notices a mirrored database's display name has a typo shortly after it was created. Updating just the `displayName` field fixes the name while leaving the mirroring pipeline untouched.
