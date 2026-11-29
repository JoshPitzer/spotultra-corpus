---
plane: Fabric
spotultra_id: "189"
operation_id: Items_UpdateDataAgentDefinition
capability: agents/data-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 189 — Items_UpdateDataAgentDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the public definition of a specific DataAgent — replacing its configuration content (for example its data source setup and example queries) with a new set of definition parts supplied in the request. It changes what the DataAgent is configured to do; it does not touch the DataAgent's item-level display name or description, and it does not affect the sensitivity label applied to the item.

Because applying a full definition can take time, this call is a long-running operation: the server may finish immediately, or accept the request and hand back a status URL and operation ID that the caller polls until the update completes.

## What it returns or changes

This is a write: it replaces the named DataAgent's public definition in tenant state with the definition supplied in the request body. A 200 OK response carries no body — there is no returned content to read back. A 202 Accepted response means the update is still in progress; the `Location`, `x-ms-operation-id`, and `Retry-After` headers let the caller track completion.

The request body's `definition` field (required) is a `DataAgentPublicDefinition` — a format plus a list of parts, each with a file path, base64-encoded payload, and payload type. The optional `updateMetadata` query parameter, when set to `true` and a `.platform` file is included among the supplied parts, also updates the item's metadata from that file's contents; otherwise only the definition content itself changes.

## Who can call it and at what scope

The caller must hold *read and write* permissions on the specific DataAgent whose definition is being updated. This is caller-scoped and item-scoped: it changes only the one DataAgent named in the path, not other items or anything tenant-wide. It requires the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The update can fail with `OperationNotSupportedForItem` if the operation isn't supported for the requested item, or `CorruptedPayload` if the supplied definition payload is invalid. The service enforces a rate limit and returns a `Retry-After` header on 429 responses. As a long-running operation, completion may require polling rather than being confirmed in the initial response.
