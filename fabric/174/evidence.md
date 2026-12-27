---
plane: Fabric
spotultra_id: "174"
operation_id: Items_UpdateCopyJobDefinition
capability: data-factory/copy-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 174 — Items_UpdateCopyJobDefinition

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "174"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/copy-job.json` (spec record)

Updating the CopyJob's definition, does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition"]["post"].description`)
Permissions: The caller must have *read and write* permissions for the copy job. (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: CopyJob.ReadWrite.All or Item.ReadWrite.All (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition"]["post"].description`)
URI Parameters: `updateMetadata` (query, boolean, optional) — "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/items/update-copy-job-definition

Overrides the definition for the specified CopyJob. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition`, with optional parameters: `POST .../updateDefinition?updateMetadata={updateMetadata}`.
Request Body: `definition` (CopyJobDefinition, required) — the CopyJob public definition object, made up of `format` and a `parts` array (each part has `path`, `payload`, `payloadType`).
Responses: `200 OK` means the request completed, with no body. `202 Accepted` means the definition update was accepted and is still running; the `Location`, `x-ms-operation-id` and `Retry-After` headers let the caller track this long-running operation. `429 Too Many Requests` signals that the rate limit was hit and includes a `Retry-After` header. For other status codes, common error codes include `OperationNotSupportedForItem` (the requested item does not support the operation) and `CorruptedPayload` (the payload sent is corrupted).
The example request sends `POST /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition` with the boolean `updateMetadata` query parameter set to true and the required `definition`, whose `parts` array (each part with `path`, `payload` and `payloadType`) holds a `copyjob-content.json` part and a `.platform` part, and shows both a 200 and a 202 (asynchronous) response shape, the latter including `Location`, `x-ms-operation-id`, and `Retry-After` headers.

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
