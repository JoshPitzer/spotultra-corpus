---
plane: Fabric
spotultra_id: "817"
operation_id: Items_CreateCustomStreamConnector
capability: eventstream/custom-stream-connector/create
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 817 — Items_CreateCustomStreamConnector

## Operation

POST `/v1/workspaces/{workspaceId}/customStreamConnectors` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a Custom Stream Connector item in a workspace, optionally with its definition. Without a definition the connector is created empty and its content can be supplied later with fabric/819.

## What it returns or changes

The body needs `displayName` and may carry `description`, `folderId` and a `definition` (`format` and `parts`). The call can be long-running: it returns 201 with the created item (the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`) or 202 while provisioning is in progress, to be followed through the long-running operation APIs. Errors include `InvalidItemDisplayName`, `ItemDisplayNameAlreadyInUse`, `WorkspaceItemsLimitExceeded` and `CorruptedPayload`.

## Who can call it and at what scope

The change is scoped to one workspace. The caller must have a contributor workspace role. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Custom Stream Connector item is in Preview. The workspace must be on a supported Fabric capacity. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
