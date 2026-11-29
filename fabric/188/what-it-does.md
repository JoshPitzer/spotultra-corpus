---
plane: Fabric
spotultra_id: "188"
operation_id: Items_GetDataAgentDefinition
capability: agents/data-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 188 — Items_GetDataAgentDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition of a specific DataAgent — the configuration content that drives how the agent behaves, expressed as a set of definition parts (for example a `DataAgentV1.json` file and a `.platform` metadata file), each returned base64-encoded. It is used to see or export what a DataAgent is actually configured to do, beyond its item-level display name and description. The sensitivity label applied to the DataAgent item is not part of the definition returned by this call.

Because assembling a full definition can take time, this call is a long-running operation: the server may return the definition immediately, or accept the request and hand back a status URL and operation ID that the caller polls until retrieval completes.

## What it returns or changes

This is a read of existing configuration content; it does not create, change, or remove any DataAgent or definition data. On immediate success (200 OK) the response is a `DataAgentDefinitionResponse` containing the `definition` — a `DataAgentPublicDefinition` with a `format` and a `parts` array, each part carrying its file `path`, base64 `payload`, and `payloadType`. On 202 Accepted, no definition is returned yet; the `Location`, `x-ms-operation-id`, and `Retry-After` response headers let the caller track completion.

The optional `format` query parameter selects the format the public definition is returned in.

## Who can call it and at what scope

The caller must hold *read and write* permissions on the specific DataAgent whose definition is being retrieved — a higher bar than a plain read, per Microsoft's documented permissions for this call. This is caller-scoped and item-scoped: it returns the definition of only the one DataAgent named in the path, not a workspace-wide or tenant-wide view. It requires the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

Retrieval can fail with `OperationNotSupportedForItem` if the operation isn't supported for the requested item. The service enforces a rate limit and returns a `Retry-After` header on 429 responses. As a long-running operation, a full definition may not be available in the initial response and can require polling.
