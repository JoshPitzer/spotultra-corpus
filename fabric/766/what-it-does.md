---
plane: Fabric
spotultra_id: "766"
operation_id: Items_GetCustomStreamConnector
capability: eventstream/custom-stream-connector/get
method: GET
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 766 — Items_GetCustomStreamConnector

## Operation

GET `/v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the properties of one Custom Stream Connector item by workspace ID and item ID. It returns the item's metadata, not its definition.

## What it returns or changes

Returns 200 with the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`. `ItemNotFound` is returned when the item does not exist. The connector's content is read with fabric/818 instead.

## Who can call it and at what scope

The read is scoped to one item in one workspace. The caller must have read permissions for the Custom Stream Connector. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Custom Stream Connector item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
