---
plane: Fabric
spotultra_id: "782"
operation_id: Items_ListMonitoringItems
capability: monitoring/monitoring/list
method: GET
path: /v1/workspaces/{workspaceId}/monitoringItems
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 782 — Items_ListMonitoringItems

## Operation

GET `/v1/workspaces/{workspaceId}/monitoringItems` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the Monitoring items in a Fabric workspace, optionally limited to one folder.

By default, items in nested folders are included (`recursive` defaults to `true`); `rootFolderId` starts the listing at a specific folder instead of the workspace root.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of Monitoring items, each with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `logicalId`, `tags`, `sensitivityLabel`, `defaultIdentity` and `properties.dataCollectionState` (`Enabled` or `Disabled`). `continuationToken` and `continuationUri` appear when more pages remain.

## Who can call it and at what scope

The call is scoped to one workspace. The caller needs at least the viewer workspace role. Delegated scopes: Workspace.Read.All or Workspace.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. The API is paginated. A 429 response carries a `Retry-After` header. The documented error `InvalidItemType` means an invalid item type.
