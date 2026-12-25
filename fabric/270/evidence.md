---
plane: Fabric
spotultra_id: "270"
operation_id: Items_UpdateEnvironmentDefinition
capability: spark/environment/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 270 — Items_UpdateEnvironmentDefinition

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "270"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Updating the environment's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Environment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/update-environment-definition

Overrides the definition for the specified environment. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition`, with an optional `updateMetadata` query parameter.
`updateMetadata`: When set to true and the `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in the `.platform` file.
Request body (`UpdateEnvironmentDefinitionRequest`, required): `definition` — an `EnvironmentDefinition` with `format` and a `parts` array of `path`, `payload` (base64), `payloadType`.
Response `200 OK`: request completed successfully (no response body). `202 Accepted` indicates the update definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `OperationNotSupportedForItem` — Operation not supported for requested item; `CorruptedPayload` — The provided payload is corrupted.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON` and the parts the environment had. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
