---
plane: Fabric
spotultra_id: "409"
operation_id: Items_UpdateKQLQuerysetDefinition
capability: kql/kql-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 409 — Items_UpdateKQLQuerysetDefinition

## Spec source

`tools/sources/authoring/kql/actions/kql-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "409"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-queryset.json` (spec record)

Permissions: the caller must have read and write permissions for the KQL queryset. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: KQLQueryset.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqlqueryset/items/update-kql-queryset-definition

Overrides the definition for the specified KQL queryset. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition`, with optional parameter `updateMetadata`.
`updateMetadata` — when set to true and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body field: `definition` (required) — the KQL queryset public definition object, made up of definition parts (path, base64-encoded payload, payload type).
Responses: 200 OK indicates the request completed successfully with no body; 202 Accepted indicates the update is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error codes `OperationNotSupportedForItem` (operation not supported for the requested item), `CorruptedPayload` (the provided payload is corrupted).

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
