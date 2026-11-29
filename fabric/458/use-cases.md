---
plane: Fabric
spotultra_id: "458"
operation_id: Items_CreateMirroredDatabase
capability: mirroring/mirrored-database/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 458 — Items_CreateMirroredDatabase

## 1. Standing up mirroring for a new external database

A team wants to bring a new source database's data into OneLake for analytics. Creating a mirrored database with a prepared definition provisions the Fabric item that will host that mirroring.

## 2. Organizing a new mirrored database into a specific folder

A workspace is structured with folders by data domain, and a new mirrored database needs to land in the right one from the start. Supplying `folderId` at creation places the new item directly into that folder rather than the workspace root.

## 3. Creating a mirrored database with a sensitivity label already applied

A new mirrored database will contain data that must carry a specific sensitivity label from the moment it exists. Supplying `sensitivityLabelSettings` in the create request applies the label as part of creation.
