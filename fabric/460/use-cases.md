---
plane: Fabric
spotultra_id: "460"
operation_id: Items_GetMirroredDatabase
capability: mirroring/mirrored-database/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 460 — Items_GetMirroredDatabase

## 1. Confirming a mirrored database's current properties before acting on it

Before updating or deleting a mirrored database, a caller wants to confirm its current display name, description, and folder. Getting the item by its ID returns its current property values.

## 2. Finding the OneLake path to a mirrored database's tables

A downstream job needs the exact OneLake path where a specific mirrored database's tables live. Getting the item returns `oneLakeTablesPath` in its `properties`.

## 3. Checking a mirrored database's SQL endpoint connection details

An analyst wants to connect a tool to a mirrored database's SQL endpoint and needs its connection string and provisioning status. Getting the item returns `sqlEndpointProperties` with that information.
