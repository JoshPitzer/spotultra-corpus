---
plane: Fabric
spotultra_id: "436"
operation_id: Items_UpdateMap
capability: maps/map/update
method: PATCH
path: /v1/workspaces/{workspaceId}/maps/{mapId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 436 — Items_UpdateMap

## 1. Renaming a Map after a project rebrand

A project that a Map visualizes has been renamed, and the Map's display name should match. Updating `displayName` on the Map gives it the new name without touching its layers.

## 2. Clarifying what a Map shows for other workspace users

A Map's description is vague or outdated, making it hard for others to know what it visualizes at a glance. Updating `description` gives it a clearer explanation.

## 3. Fixing a typo in a Map's name or description

Someone notices a spelling mistake in a Map's display name shortly after it was created. Updating just the `displayName` field corrects it without recreating the item or touching its configuration.
