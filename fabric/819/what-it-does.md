---
plane: Fabric
spotultra_id: "819"
operation_id: Items_UpdateCustomStreamConnectorDefinition
capability: eventstream/custom-stream-connector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 819 — Items_UpdateCustomStreamConnectorDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the definition of an existing Custom Stream Connector with the definition parts supplied in the request. `connector.json` is always needed. Stored package versions stay when they are left out and cannot be replaced: send changed code as a new version. An icon left out is removed.

## What it returns or changes

The body carries `definition` with required `parts` and an optional `format`. When `updateMetadata` is true and the definition includes a `.platform` file, the item's metadata is also updated from that file. Returns 200 with no body, or 202 while the update is in progress, to be followed through the long-running operation APIs. Errors include `OperationNotSupportedForItem` and `CorruptedPayload`.

## Who can call it and at what scope

The change is scoped to one item in one workspace. The caller must have read and write permissions for the Custom Stream Connector. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Custom Stream Connector item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded. A stored version sent with other content is refused, but the description and icon of that request are applied.
