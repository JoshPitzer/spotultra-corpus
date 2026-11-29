---
plane: Fabric
spotultra_id: "818"
operation_id: Items_GetCustomStreamConnectorDefinition
capability: eventstream/custom-stream-connector/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 818 — Items_GetCustomStreamConnectorDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the public definition of a Custom Stream Connector, meaning its content as a set of definition parts that can be saved, inspected or reused to create or update a connector.

## What it returns or changes

Returns 200 with `definition`, holding `format` and `parts` (each part has a path, a payload and a payload type). The optional `format` query parameter picks the definition format. The call can be long-running: it may return 202 while the definition is being retrieved, to be followed through the long-running operation APIs. `OperationNotSupportedForItem` is a documented error.

## Who can call it and at what scope

The read is scoped to one item in one workspace. The caller must have read and write permissions for the Custom Stream Connector (read alone is not enough). Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Custom Stream Connector item is in Preview. To get the definition of a connector protected by an encrypted sensitivity label, the caller needs usage rights that allow removing the label. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
