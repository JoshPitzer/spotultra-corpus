---
plane: Fabric
spotultra_id: "765"
operation_id: Items_ListCustomStreamConnectors
capability: eventstream/custom-stream-connector/list
method: GET
path: /v1/workspaces/{workspaceId}/customStreamConnectors
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 765 — Items_ListCustomStreamConnectors

## 1. Finding a connector's ID

A developer lists connectors with fabric/765, finds the connector by display name, and reads its definition with fabric/818.

## 2. Folder-scoped inventory

A team lists only the connectors under a project folder by passing `rootFolderId` and `recursive` set to false to fabric/765.

## 3. Bulk cleanup

An admin lists connectors with fabric/765 and deletes those with a test prefix using fabric/737.
