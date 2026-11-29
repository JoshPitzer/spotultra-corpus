---
plane: Fabric
spotultra_id: "451"
operation_id: Items_UpdateMirroredCatalog
capability: mirroring/mirrored-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 451 — Items_UpdateMirroredCatalog

## 1. Renaming after a naming convention change

A workspace adopts a new naming standard for mirrored items. An administrator updates an existing Mirrored Catalog's `displayName` to match the new convention, without altering its mirroring configuration.

## 2. Adding context for teammates

A Mirrored Catalog was created with no description, and teammates aren't sure what it's for. Its owner updates the `description` field to explain which source system and namespace it mirrors, making it easier for others to understand at a glance.

## 3. Fixing a typo in the item name

An engineer notices a Mirrored Catalog was created with a misspelled display name. They update just the `displayName` field to correct the spelling, leaving the mirroring connection and scope untouched.
