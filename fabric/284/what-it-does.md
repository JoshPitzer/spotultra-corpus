---
plane: Fabric
spotultra_id: "284"
operation_id: Items_UpdateEventhouseDefinition
capability: eventhouse/eventhouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 284 — Items_UpdateEventhouseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sends a definition to an existing eventhouse, identified by its item ID within a workspace. The definition's own part, `EventhouseProperties.json`, is an empty object: in tests an update changed neither the eventhouse nor its databases. Its databases have definitions of their own (fabric/402).

Because applying a new definition can take time, this is a long-running operation: the API may respond immediately that the update completed, or it may respond that the update has been accepted and is still in progress, giving the caller a way to track completion.

## What it returns or changes

The caller supplies a `definition` object made up of `parts`, each with a `path`, a base64-encoded `payload`, and a `payloadType`, and Fabric stores nothing from `EventhouseProperties.json` beyond the empty object. A 200 response means the update completed with no response body; a 202 response means the update is still in progress, with a `Location` header and an `x-ms-operation-id` for polling status, plus a `Retry-After` header. The optional `updateMetadata` parameter, when set to true and a `.platform` file is included in the definition, also updates the item's metadata using that file's contents.

## Who can call it and at what scope

The change is scoped to the single eventhouse named in the request, within the workspace named in the request — it does not affect other items or other workspaces. The caller must have *read and write* permissions for the eventhouse, and the request must carry the Eventhouse.ReadWrite.All or Item.ReadWrite.All delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The endpoint is subject to the service's rate limiting: exceeding it returns a 429 response with a `Retry-After` header. The call fails with an OperationNotSupportedForItem error if updating the definition isn't supported for the requested item, or a CorruptedPayload error if the supplied payload is corrupted. Because the update is a long-running operation, a 202 response requires polling the operation status before completion is confirmed.
