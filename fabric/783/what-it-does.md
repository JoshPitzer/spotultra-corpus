---
plane: Fabric
spotultra_id: "783"
operation_id: Items_GetMonitoring
capability: monitoring/monitoring/get
method: GET
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 783 — Items_GetMonitoring

## Operation

GET `/v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the properties of one Monitoring item in a Fabric workspace, including whether its data collection is enabled.

## What it returns or changes

This is a read operation and changes nothing. The 200 response is the Monitoring item: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `logicalId`, `tags`, `sensitivityLabel`, `defaultIdentity` and `properties.dataCollectionState` (`Enabled` or `Disabled`). The data collection state is read-only here and changes only through `fabric/831` and `fabric/830`.

## Who can call it and at what scope

The call is scoped to one Monitoring item in a workspace. The caller needs read permission on the Monitoring item. Delegated scopes: Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. The documented error `ItemNotFound` means the item was not found. A 429 response carries a `Retry-After` header.
