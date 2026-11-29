---
plane: Fabric
spotultra_id: "803"
operation_id: Items_UpdateMonitoring
capability: monitoring/monitoring/update
method: PATCH
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 803 — Items_UpdateMonitoring

## Operation

PATCH `/v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the display name or description of a Monitoring item in a Fabric workspace.

Only `displayName` (up to 128 characters) and `description` (up to 256 characters) can be changed here; the definition and data collection state are changed by other operations.

## What it returns or changes

This operation changes the item's name or description. The 200 response returns the updated Monitoring item with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `logicalId`, `tags`, `sensitivityLabel`, `defaultIdentity` and `properties.dataCollectionState` (`Enabled` or `Disabled`).

## Who can call it and at what scope

The call is scoped to one Monitoring item in a workspace. The caller needs read and write permissions on the Monitoring item. Delegated scope: Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. Documented errors: `ItemNotFound` when the item was not found and `InvalidRequest` for an invalid update request. A 429 response carries a `Retry-After` header.
