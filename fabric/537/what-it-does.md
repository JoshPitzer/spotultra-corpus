---
plane: Fabric
spotultra_id: "537"
operation_id: Items_GetOperationsAgent
capability: agents/operations-agent/get
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 537 — Items_GetOperationsAgent

## Operation

GET `/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific OperationsAgent item, identified by its ID within a given workspace. It is a single-item lookup: the caller supplies the workspace ID and the OperationsAgent ID, and the service returns that item's current state and metadata.

The OperationsAgent item type is currently in Preview. An OperationsAgent is a Fabric item with a lifecycle state — it is either `Active` (running) or `Inactive` (not running) — captured in the returned `properties.state` field.

## What it returns or changes

The response is an `OperationsAgent` object. It includes standard Fabric item fields — `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel` — plus the agent-specific `properties.state` value (`Active` or `Inactive`). No optional query parameters are defined for this operation; the only inputs are the two required path parameters, `workspaceId` and `operationsAgentId`.

This is a read-only lookup: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single OperationsAgent identified in the path, within the specified workspace — not tenant-wide. The caller must have read permissions for that OperationsAgent. The required delegated scope is `Item.Read.All` or `Item.ReadWrite.All`. Supported identities: user principals are supported; service principals and managed identities are not supported for this operation.

## Limitations

The OperationsAgent item type is in Preview. Exceeding the service rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. If the item does not exist, the response is an `ItemNotFound` error.
