---
plane: Fabric
spotultra_id: "799"
operation_id: Items_UpdateCustomStreamConnector
capability: eventstream/custom-stream-connector/update
method: PATCH
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 799 — Items_UpdateCustomStreamConnector

## Operation

PATCH `/v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the display name and description of a Custom Stream Connector item. It changes item properties only, not the connector's definition.

## What it returns or changes

The body may carry `displayName` and `description`. Returns 200 with the updated item (the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`). Errors include `ItemNotFound` and `InvalidItemDisplayName`.

## Who can call it and at what scope

The change is scoped to one item in one workspace. The caller must have read and write permissions for the Custom Stream Connector. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Custom Stream Connector item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
