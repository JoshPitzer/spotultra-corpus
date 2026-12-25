---
plane: Fabric
spotultra_id: "284"
operation_id: Items_UpdateEventhouseDefinition
capability: eventhouse/eventhouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 284 — Items_UpdateEventhouseDefinition

## Spec source

`tools/sources/authoring/eventhouse/actions/eventhouse.json` — the operation located by `"x-spotultra-spotultra-id": "284"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventhouse/actions/eventhouse.json` (spec record)

Overrides the definition for the specified eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Eventhouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition"]["post"].description`)
Common error codes: OperationNotSupportedForItem - Operation not supported for requested item; CorruptedPayload - The provided payload is corrupted. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventhouse/items/update-eventhouse-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition`, with an optional `updateMetadata` query parameter.
The `updateMetadata` parameter: when set to true and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body: `definition` (required) — the `EventhouseDefinition` object made up of `parts`, each with a `path`, a base64 `payload`, and a `payloadType`.
200 OK indicates the request completed successfully, with no response body.
202 Accepted indicates the update is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the update succeeded.

Updates with an empty `EventhouseProperties.json`, with a member in it and with only another file all succeeded. The file read back as an empty object, and the KQL database and its rows were unchanged. An update with a `.platform` part and `updateMetadata` true renamed the eventhouse.
