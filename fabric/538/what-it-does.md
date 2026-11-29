---
plane: Fabric
spotultra_id: "538"
operation_id: Items_UpdateOperationsAgent
capability: agents/operations-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 538 — Items_UpdateOperationsAgent

## Operation

PATCH `/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one specific, already-known OperationsAgent item, identified by its ID within a given workspace. The caller supplies the workspace ID and the OperationsAgent ID in the path, and a request body containing the new `displayName` and/or `description`; the service applies those changes to the existing item and returns the updated item.

The OperationsAgent item type is currently in Preview. This is a partial update: the request body carries only the fields the caller wants to change (display name, description), not a full replacement of the item's properties, and it does not touch the agent's lifecycle `state` (`Active`/`Inactive`) or its underlying definition content.

## What it returns or changes

The call changes the target OperationsAgent's `displayName` and/or `description` in the workspace. The `displayName` must follow Fabric's naming rules for the item type; `description` has a maximum length of 256 characters.

The response is the updated `OperationsAgent` object, echoing the new `displayName` and `description` alongside the item's `id`, `type` ("OperationsAgent"), and `workspaceId`. The full `OperationsAgent` object also carries `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties.state` (`Active` or `Inactive`), none of which this operation modifies.

## Who can call it and at what scope

The change is scoped to the single OperationsAgent identified in the path, within the specified workspace — not tenant-wide. The caller must have read and write permissions for that OperationsAgent. The required delegated scope is `Item.ReadWrite.All`. Supported identities: user principals are supported; service principals and managed identities are not supported for this operation.

## Limitations

The OperationsAgent item type is in Preview. Exceeding the service rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. If the item does not exist, the response is an `ItemNotFound` error; an invalid update request returns an `InvalidRequest` error.
