---
plane: Fabric
spotultra_id: "539"
operation_id: Items_GetOperationsAgentDefinition
capability: agents/operations-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 539 — Items_GetOperationsAgentDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition of a specific OperationsAgent item that already exists in a Fabric workspace. The caller identifies the workspace by `workspaceId` and the OperationsAgent by `operationsAgentId`, and the service returns the item's underlying definition content rather than just its display properties.

The OperationsAgent item type is currently in Preview. The definition is returned as a set of named parts (for example an `OperationsAgentV1.json` part and a `.platform` part), each base64-encoded, in the format used to support CI/CD scenarios in Fabric — the same shape used to move an OperationsAgent's definition between workspaces or source control. The sensitivity label of the item is explicitly not included as part of the definition returned by this call.

Because assembling the definition can take time, this call supports Fabric's long-running-operation pattern: it can return the definition immediately, or it can return a 202-Accepted response while the definition is retrieved in the background, with headers the caller uses to poll for the finished result.

## What it returns or changes

On success (200), the response is an `OperationsAgentDefinitionResponse` containing a `definition` object with a `format` and a `parts` array; each part has a `path`, a base64-encoded `payload`, and a `payloadType` (currently `InlineBase64`). On a 202 response, the definition is still being assembled and the caller polls the operation using the `Location` and `x-ms-operation-id` headers, honoring the `Retry-After` delay.

The optional `format` query parameter selects the definition format to return; the only documented value is `OperationsAgentV1`, the JSON format designed for CI/CD scenarios. This operation retrieves existing content only — it does not create, modify, or delete the OperationsAgent or any other tenant resource.

## Who can call it and at what scope

Results are scoped to the single OperationsAgent identified by `operationsAgentId` within the specified workspace — not tenant-wide. The caller must have read and write permissions for that OperationsAgent. The required delegated scope is `Item.ReadWrite.All`. Of the Microsoft Entra identities Fabric supports, only user identities can call this operation; service principals and managed identities are not supported.

## Limitations

The OperationsAgent item type is in Preview. The service enforces a rate limit; when exceeded it returns 429 with a `Retry-After` header. If the operation is not supported for the requested item, the service returns the `OperationNotSupportedForItem` error code. Additional `format` values may be added over time beyond the currently documented `OperationsAgentV1`.
