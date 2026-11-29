---
plane: Fabric
spotultra_id: "737"
operation_id: Items_DeleteCustomStreamConnector
capability: eventstream/custom-stream-connector/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 737 — Items_DeleteCustomStreamConnector

## Operation

DELETE `/v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a Custom Stream Connector item from a workspace, identified by the workspace ID and the connector's item ID.

## What it returns or changes

A successful call returns 200 with no response body. The Custom Stream Connector item is removed from the workspace. `ItemNotFound` is returned when the item does not exist.

## Who can call it and at what scope

The effect is scoped to one item in one workspace. The caller must have write permissions for the Custom Stream Connector. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Custom Stream Connector item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
